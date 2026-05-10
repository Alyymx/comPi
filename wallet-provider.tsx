"use client";

import { useState } from "react";

interface IntentFormProps {
  onSubmit: (intent: string) => void;
  loading: boolean;
  connected: boolean;
}

export function IntentForm({ onSubmit, loading, connected }: IntentFormProps) {
  const [intent, setIntent] = useState("");

  const handleSubmit = () => {
    if (!intent.trim() || loading) return;
    onSubmit(intent.trim());
  };

  return (
    <div
      className="rounded-xl p-5 border glow-pulse"
      style={{ background: "var(--compi-surface)", borderColor: "var(--compi-border)" }}
    >
      <label
        className="block text-xs font-mono mb-2"
        style={{ color: "var(--compi-muted)" }}
      >
        // express your intent
      </label>
      <div className="flex gap-3">
        <input
          type="text"
          value={intent}
          onChange={(e) => setIntent(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
          placeholder="Move 1 ETH from Base to Solana and buy $BONK..."
          disabled={loading}
          className="flex-1 px-4 py-3 rounded-lg text-sm font-mono outline-none transition-all"
          style={{
            background: "rgba(255,255,255,0.04)",
            border: "1px solid var(--compi-border)",
            color: "var(--compi-text)",
            caretColor: "var(--compi-accent)",
          }}
        />
        <button
          onClick={handleSubmit}
          disabled={!intent.trim() || loading || !connected}
          className="px-5 py-3 rounded-lg font-display font-semibold text-sm transition-all disabled:opacity-40 disabled:cursor-not-allowed"
          style={{
            background: "linear-gradient(135deg, #7c6af7, #4fc8e8)",
            color: "white",
            minWidth: "100px",
          }}
        >
          {loading ? (
            <span className="flex items-center gap-2">
              <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" strokeDasharray="30 70" />
              </svg>
              Routing
            </span>
          ) : (
            "Find Route →"
          )}
        </button>
      </div>
      {!connected && (
        <p className="text-xs mt-2" style={{ color: "var(--compi-muted)" }}>
          Connect wallet to execute intents
        </p>
      )}
    </div>
  );
}
