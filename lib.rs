/**
 * vault-client.ts
 *
 * Handles all interactions with the on-chain Compass safety vault (Anchor program).
 */

import { Connection, PublicKey, Keypair } from "@solana/web3.js";
import { AnchorProvider, Program, BN, web3 } from "@coral-xyz/anchor";
import { SolanaAgentKit } from "solana-agent-kit";

// Replace with your deployed program ID after `anchor deploy`
const COMPASS_PROGRAM_ID = new PublicKey(
  "COMPASSp7X8xxxxxxxxxxxxxxxxxxxxxxxxxxxxYourID"
);

/**
 * Initialize a safety vault on-chain.
 * Stores the user's minimum expected amount as a guardrail.
 */
export async function initializeVault(
  agent: SolanaAgentKit,
  minAmountExpected: bigint,
  targetTokenMint: PublicKey
): Promise<{ vaultAddress: string; minimumAmount: bigint }> {
  const intentKeypair = Keypair.generate();

  // In production, load the IDL and call program.methods.initializeIntent(...)
  // Stubbed here for clarity:
  console.log(
    `   [vault] Initializing: min=${minAmountExpected}, mint=${targetTokenMint.toBase58()}`
  );

  // Simulate the on-chain call
  // const tx = await program.methods
  //   .initializeIntent(new BN(minAmountExpected.toString()), targetTokenMint)
  //   .accounts({ intentAccount: intentKeypair.publicKey, user: agent.wallet.publicKey, systemProgram: web3.SystemProgram.programId })
  //   .signers([intentKeypair])
  //   .rpc();

  return {
    vaultAddress: intentKeypair.publicKey.toBase58(),
    minimumAmount: minAmountExpected,
  };
}

/**
 * Fulfill the vault after a successful cross-chain execution.
 * The on-chain program will revert if actualAmount < minExpectedAmount.
 */
export async function fulfillVault(
  agent: SolanaAgentKit,
  vaultAddress: string,
  actualAmount: bigint
): Promise<void> {
  console.log(
    `   [vault] Fulfilling vault ${vaultAddress} with amount ${actualAmount}`
  );

  // In production:
  // await program.methods
  //   .fulfillIntent(new BN(actualAmount.toString()))
  //   .accounts({ intentAccount: new PublicKey(vaultAddress), owner: agent.wallet.publicKey })
  //   .rpc();
}

/**
 * Cancel an incomplete vault (e.g. if execution fails or user changes mind).
 */
export async function cancelVault(
  agent: SolanaAgentKit,
  vaultAddress: string
): Promise<void> {
  console.log(`   [vault] Cancelling vault ${vaultAddress}`);

  // In production:
  // await program.methods
  //   .cancelIntent()
  //   .accounts({ intentAccount: new PublicKey(vaultAddress), owner: agent.wallet.publicKey })
  //   .rpc();
}
