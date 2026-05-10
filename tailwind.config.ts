"use client";

import type { RouteData } from "@/app/page";

interface RouteDisplayProps {
  route: RouteData;
  onExecute: () => void;
  txStatus: "idle" | "executing" | "success" | "error";
  txHash: string | null;
  connected: boolean;
}

export function RouteDisplay({ route, onExecute, txStatus, txHash, connected }: RouteDisplayProps) {
  return (
    <div
      className="rounded-xl border overflow-hidden fade-in-up"
      style={{ background: "var(--compi-surface)", borderColor: "var(--compi-border)" }}
    >
      {/* Header */}
      <div
        className="px-5 py-4 border-b flex items-center justify-between"
        style={{ borderColor: "var(--compi-border)" }}
      >
        <span className="font-display font-semibold text-sm" style={{ color: "var(--compi-text)" }}>
          Route Found
        </span>
        <span
          className="text-xs px-2 py-0.5 rounded-full font-mono"
          style={{
            background: "rgba(45,202,140,0.12)",
            color: "var(--compi-green)",
            border: "1px solid rgba(45,202,140,0.25)",
          }}
        >
          ✓ optimal
        </span>
      </div>

      {/* Route flow */}
      <div className="px-5 py-5">
        <div className="flex items-center gap-3 mb-5 flex-wrap">
          <ChainBadge chain={route.fromChain} token={route.fromToken} amount={route.fromAmount} />
          <div className="flex-1 flex items-center gap-1 min-w-[80px]">
            <div className="flex-1 h-px" style={{ background: "var(--compi-border)" }} />
            <span className="text-xs font-mono px-2 py-1 rounded" style={{
              background: "rgba(124,106,247,0.1)",
              color: "var(--compi-accent)",
              border: "1px solid rgba(124,106,247,0.2)",
            }}>
              {route.bridge}
            </span>
            <div className="flex-1 h-px" style={{ background: "var(--compi-border)" }} />
          </div>
          <ChainBadge chain={route.toChain} token={route.toToken} amount={route.estimatedOutput} isOutput />
        </div>

        {/* Details grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-5">
          {[
            { label: "DEX", value: route.dex },
            { label: "Est. Time", value: route.estimatedTime },
            { label: "Min Received", value: route.minReceived },
          ].map(({ label, value }) => (
            <div
              key={label}
              className="rounded-lg px-3 py-2.5"
              style={{ background: "rgba(255,255,255,0.03)", border: "1px solid var(--compi-border)" }}
            >
              <div className="text-xs mb-0.5" style={{ color: "var(--compi-muted)" }}>{label}</div>
              <div className="text-sm font-mono font-medium" style={{ color: "var(--compi-text)" }}>{value}</div>
            </div>
          ))}
        </div>

        {/* Steps */}
        <div className="space-y-2 mb-5">
          {route.steps.map((step, i) => (
            <div key={i} className="flex items-start gap-3">
              <div
                className="w-5 h-5 rounded-full flex items-center justify-center text-xs flex-shrink-0 mt-0.5"
                style={{
                  background:
                    step.status === "done"
                      ? "rgba(45,202,140,0.15)"
                      : step.status === "active"
                      ? "rgba(124,106,247,0.15)"
                      : "rgba(255,255,255,0.05)",
                  border: `1px solid ${
                    step.status === "done"
                      ? "rgba(45,202,140,0.3)"
                      : step.status === "active"
                      ? "rgba(124,106,247,0.3)"
                      : "var(--compi-border)"
                  }`,
                  color:
                    step.status === "done"
                      ? "var(--compi-green)"
                      : step.status === "active"
                      ? "var(--compi-accent)"
                      : "var(--compi-muted)",
                }}
              >
                {step.status === "done" ? "✓" : i + 1}
              </div>
              <div>
                <div className="text-sm font-medium" style={{ color: "var(--compi-text)" }}>{step.label}</div>
                <div className="text-xs" style={{ color: "var(--compi-muted)" }}>{step.detail}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Vault notice */}
        <div
          className="rounded-lg px-4 py-3 mb-5 flex items-start gap-3"
          style={{
            background: "rgba(124,106,247,0.06)",
            border: "1px solid rgba(124,106,247,0.15)",
          }}
        >
          <span className="text-base">🔒</span>
          <div>
            <p className="text-xs font-semibold mb-0.5" style={{ color: "var(--compi-accent)" }}>
              Anchor Safety Vault
            </p>
            <p className="text-xs" style={{ color: "var(--compi-muted)" }}>
              Funds are locked on-chain until minimum received ({route.minReceived}) is confirmed.
              The AI agent never holds custody of your assets.
            </p>
          </div>
        </div>

        {/* Execute button */}
        {txStatus === "success" ? (
          <div
            className="rounded-lg px-4 py-3 text-center"
            style={{
              background: "rgba(45,202,140,0.1)",
              border: "1px solid rgba(45,202,140,0.25)",
            }}
          >
            <p className="font-semibold text-sm mb-1" style={{ color: "var(--compi-green)" }}>
              ✓ Intent Executed Successfully
            </p>
            {txHash && (
              <p className="text-xs font-mono" style={{ color: "var(--compi-muted)" }}>
                TX: {txHash}
              </p>
            )}
          </div>
        ) : (
          <button
            onClick={onExecute}
            disabled={!connected || txStatus === "executing"}
            className="w-full py-3.5 rounded-lg font-display font-semibold text-sm transition-all disabled:opacity-40"
            style={{
              background: "linear-gradient(135deg, #7c6af7, #4fc8e8)",
              color: "white",
            }}
          >
            {txStatus === "executing" ? (
              <span className="flex items-center justify-center gap-2">
                <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                  <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" strokeDasharray="30 70" />
                </svg>
                Executing via Anchor Vault...
              </span>
            ) : (
              "Execute Intent →"
            )}
          </button>
        )}
      </div>
    </div>
  );
}

function ChainBadge({
  chain,
  token,
  amount,
  isOutput,
}: {
  chain: string;
  token: string;
  amount: string;
  isOutput?: boolean;
}) {
  return (
    <div
      className="rounded-xl px-4 py-3 text-center min-w-[110px]"
      style={{
        background: isOutput ? "rgba(45,202,140,0.07)" : "rgba(124,106,247,0.07)",
        border: `1px solid ${isOutput ? "rgba(45,202,140,0.2)" : "rgba(124,106,247,0.2)"}`,
      }}
    >
      <div className="text-lg font-mono font-bold" style={{ color: isOutput ? "var(--compi-green)" : "var(--compi-accent)" }}>
        {amount}
      </div>
      <div className="text-xs font-mono" style={{ color: "var(--compi-text)" }}>
        {token}
      </div>
      <div className="text-xs mt-0.5" style={{ color: "var(--compi-muted)" }}>
        {chain}
      </div>
    </div>
  );
}
