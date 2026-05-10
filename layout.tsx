@tailwind base;
@tailwind components;
@tailwind utilities;

:root {
  --compi-bg: #0a0b0f;
  --compi-surface: #111318;
  --compi-border: #1e2130;
  --compi-accent: #7c6af7;
  --compi-accent2: #4fc8e8;
  --compi-green: #2dca8c;
  --compi-text: #e2e4f0;
  --compi-muted: #6b7280;
}

* {
  box-sizing: border-box;
  padding: 0;
  margin: 0;
}

html,
body {
  max-width: 100vw;
  overflow-x: hidden;
  background-color: var(--compi-bg);
  color: var(--compi-text);
  font-family: "Space Grotesk", sans-serif;
}

/* Wallet adapter button override */
.wallet-adapter-button {
  background: linear-gradient(135deg, #7c6af7, #4fc8e8) !important;
  font-family: "Space Grotesk", sans-serif !important;
  font-size: 14px !important;
  font-weight: 600 !important;
  border-radius: 10px !important;
  padding: 10px 20px !important;
  height: auto !important;
  transition: all 0.2s ease !important;
}

.wallet-adapter-button:hover {
  opacity: 0.85 !important;
  transform: translateY(-1px) !important;
}

.wallet-adapter-modal-wrapper {
  background: var(--compi-surface) !important;
  border: 1px solid var(--compi-border) !important;
  border-radius: 16px !important;
}

@keyframes shimmer {
  0% { background-position: -200% 0; }
  100% { background-position: 200% 0; }
}

.shimmer {
  background: linear-gradient(90deg, transparent, rgba(124,106,247,0.1), transparent);
  background-size: 200% 100%;
  animation: shimmer 2s infinite;
}

@keyframes fadeInUp {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}

.fade-in-up {
  animation: fadeInUp 0.5s ease forwards;
}

@keyframes glow {
  0%, 100% { box-shadow: 0 0 20px rgba(124,106,247,0.2); }
  50% { box-shadow: 0 0 40px rgba(124,106,247,0.4); }
}

.glow-pulse {
  animation: glow 3s ease-in-out infinite;
}
