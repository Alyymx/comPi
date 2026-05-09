import { createConfig, getQuote, executeRoute } from "@lifi/sdk";
import { SolanaAgentKit } from "solana-agent-kit";
import { Connection, PublicKey } from "@solana/web3.js";
import * as dotenv from "dotenv";
import { parseIntent, type ParsedIntent } from "./intent-parser";
import { initializeVault, fulfillVault } from "./vault-client";

dotenv.config();

// ─── LI.FI Setup ─────────────────────────────────────────────────────────────

createConfig({
  integrator: process.env.LIFI_INTEGRATOR || "Compass-Protocol",
});

// ─── Solana Agent Setup ───────────────────────────────────────────────────────

const agent = new SolanaAgentKit(
  process.env.PRIVATE_KEY!,
  process.env.RPC_URL || "https://api.mainnet-beta.solana.com",
  process.env.OPENAI_API_KEY
);

// ─── Core Logic ───────────────────────────────────────────────────────────────

/**
 * Find the best cross-chain route via LI.FI
 */
export async function findBestRoute(intent: ParsedIntent) {
  console.log(`🔍 Finding route: ${intent.fromAmount} ${intent.fromToken} on ${intent.fromChain} → ${intent.toToken} on ${intent.toChain}`);

  const quote = await getQuote({
    fromChain: intent.fromChain,
    toChain: intent.toChain,
    fromToken: intent.fromToken,
    toToken: intent.toToken,
    fromAmount: intent.fromAmount,
    fromAddress: intent.userAddress,
  });

  console.log(`✅ Best route found via ${quote.tool} — estimated output: ${quote.estimate.toAmount}`);
  return quote;
}

/**
 * Main Compass execution pipeline:
 * 1. Parse the natural-language intent
 * 2. Initialize on-chain safety vault
 * 3. Find best LI.FI route
 * 4. Execute the cross-chain swap
 * 5. Fulfill (or revert) the vault based on outcome
 * 6. Return a Solana Blink URL for signing
 */
export async function executeIntent(naturalLanguageIntent: string, userAddress: string) {
  console.log("\n🧭 Compass: Processing intent...");
  console.log(`   "${naturalLanguageIntent}"\n`);

  // Step 1: Parse intent
  const intent = await parseIntent(naturalLanguageIntent, userAddress);
  console.log("📋 Parsed intent:", intent);

  // Step 2: Initialize safety vault on-chain
  const { vaultAddress, minimumAmount } = await initializeVault(
    agent,
    intent.minExpectedAmount,
    new PublicKey(intent.targetTokenMint)
  );
  console.log(`🔒 Safety vault initialized: ${vaultAddress}`);

  // Step 3: Find best route
  const quote = await findBestRoute(intent);

  // Step 4: Execute the route (this bridges and swaps)
  let executionResult;
  try {
    executionResult = await executeRoute(quote as any, {
      updateRouteHook: (route) => {
        const step = route.steps[route.steps.length - 1];
        console.log(`   ↳ ${step.type}: ${step.action.fromChainId} → ${step.action.toChainId}`);
      },
    });
    console.log("✅ Cross-chain execution complete");
  } catch (err) {
    console.error("❌ Execution failed — vault will reject, funds safe:", err);
    throw err;
  }

  // Step 5: Fulfill vault (validates slippage on-chain)
  const actualAmount = BigInt(executionResult.steps[0]?.execution?.toAmount || "0");
  await fulfillVault(agent, vaultAddress, actualAmount);
  console.log(`✅ Vault fulfilled: received ${actualAmount.toString()}`);

  // Step 6: Generate Blink URL for signing
  const blinkUrl = generateBlinkUrl(vaultAddress, quote);
  console.log(`\n⚡ Blink URL ready: ${blinkUrl}`);

  return {
    success: true,
    vaultAddress,
    blinkUrl,
    quote,
    actualAmount: actualAmount.toString(),
  };
}

function generateBlinkUrl(vaultAddress: string, quote: any): string {
  const baseUrl = process.env.BLINKS_BASE_URL || "https://compass.dial.to";
  const params = new URLSearchParams({
    vault: vaultAddress,
    route: quote.id,
  });
  return `${baseUrl}/swap?${params.toString()}`;
}

// ─── CLI Entry Point ──────────────────────────────────────────────────────────

async function main() {
  const userIntent = process.argv[2] || "Move 1 ETH from Base to Solana and buy $BONK";
  const userAddress = process.argv[3] || agent.wallet.publicKey.toBase58();

  try {
    const result = await executeIntent(userIntent, userAddress);
    console.log("\n🎉 Intent executed successfully!");
    console.log("   Blink URL:", result.blinkUrl);
  } catch (err) {
    console.error("\n💥 Intent execution failed:", err);
    process.exit(1);
  }
}

main();
