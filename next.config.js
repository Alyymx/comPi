import { NextRequest, NextResponse } from "next/server";

// Simple intent parser — returns a mock route for demo
// Wire up real LI.FI SDK + Anchor calls here
function parseIntent(intent: string) {
  const lower = intent.toLowerCase();

  // Extract amount
  const amountMatch = intent.match(/(\d+\.?\d*)\s*(eth|sol|usdc|usdt|matic|bnb)/i);
  const amount = amountMatch ? amountMatch[1] : "1";
  const fromToken = amountMatch ? amountMatch[2].toUpperCase() : "ETH";

  // Detect chains
  const fromChain =
    lower.includes("base") ? "Base" :
    lower.includes("arbitrum") ? "Arbitrum" :
    lower.includes("polygon") ? "Polygon" :
    lower.includes("ethereum") || lower.includes("mainnet") ? "Ethereum" :
    "Ethereum";

  const toChain =
    lower.includes("solana") || lower.includes("sol") ? "Solana" :
    lower.includes("base") && !lower.includes("from base") ? "Base" :
    "Solana";

  // Detect output token
  const toToken =
    lower.includes("bonk") ? "$BONK" :
    lower.includes("jup") ? "JUP" :
    lower.includes("ray") ? "RAY" :
    toChain === "Solana" ? "SOL" :
    "USDC";

  const minPct = lower.match(/(\d+)%/) ? parseInt(lower.match(/(\d+)%/)![1]) / 100 : 0.95;
  const estimated = (parseFloat(amount) * 0.97).toFixed(4);
  const minReceived = (parseFloat(amount) * minPct).toFixed(4);

  return {
    fromChain,
    toChain,
    fromToken,
    toToken,
    fromAmount: amount,
    estimatedOutput: estimated,
    estimatedTime: "~45s",
    bridge: "LI.FI",
    dex: toChain === "Solana" ? "Jupiter" : "Uniswap V3",
    minReceived: `${minReceived} ${toToken}`,
    steps: [
      {
        label: `Approve ${fromToken} on ${fromChain}`,
        detail: `Grant LI.FI permission to bridge ${amount} ${fromToken}`,
        status: "done" as const,
      },
      {
        label: `Bridge via LI.FI`,
        detail: `${fromChain} → ${toChain} through optimal route`,
        status: "active" as const,
      },
      {
        label: `Lock in Anchor Safety Vault`,
        detail: `Enforce min received: ${minReceived} ${toToken}`,
        status: "pending" as const,
      },
      {
        label: `Swap on ${toChain === "Solana" ? "Jupiter" : "Uniswap V3"}`,
        detail: `Execute final swap to ${toToken}`,
        status: "pending" as const,
      },
      {
        label: "Release from Vault",
        detail: "Confirm conditions met, release funds to wallet",
        status: "pending" as const,
      },
    ],
  };
}

export async function POST(req: NextRequest) {
  try {
    const { intent, wallet } = await req.json();

    if (!intent || typeof intent !== "string") {
      return NextResponse.json({ error: "Missing intent" }, { status: 400 });
    }

    // TODO: Replace with real LI.FI SDK route-finding:
    // const { routes } = await getRoutes({ fromChainId, toChainId, fromTokenAddress, ... })
    const route = parseIntent(intent);

    return NextResponse.json({ route, wallet });
  } catch (err) {
    console.error("Intent API error:", err);
    return NextResponse.json({ error: "Failed to parse intent" }, { status: 500 });
  }
}
