import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        "compi-bg": "#0a0b0f",
        "compi-surface": "#111318",
        "compi-border": "#1e2130",
        "compi-accent": "#7c6af7",
        "compi-accent2": "#4fc8e8",
        "compi-green": "#2dca8c",
        "compi-text": "#e2e4f0",
        "compi-muted": "#6b7280",
      },
      fontFamily: {
        mono: ["'JetBrains Mono'", "monospace"],
        display: ["'Space Grotesk'", "sans-serif"],
      },
      animation: {
        pulse2: "pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "spin-slow": "spin 8s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
