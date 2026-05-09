# 🧭 Compass Protocol

> **Intent-Based Cross-Chain Navigator** — Tell the AI what you want. Compass figures out the rest.

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Solana](https://img.shields.io/badge/Solana-9945FF?logo=solana&logoColor=white)](https://solana.com)
[![Anchor](https://img.shields.io/badge/Anchor-0.30-blueviolet)](https://www.anchor-lang.com/)
[![LI.FI](https://img.shields.io/badge/LI.FI-SDK-blue)](https://li.fi)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)

---

## The Problem

In 2026, cross-chain DeFi still requires 5+ tabs, manual bridging, and constant slippage monitoring. One wrong step and your funds are gone.

## The Solution

**Compass** is a trustless AI agent framework that lets users express natural-language intents — _"Move my 1 ETH from Base to Solana and buy $BONK"_ — and executes them securely using:

- **[LI.FI](https://li.fi)** for any-to-any cross-chain liquidity routing
- **Anchor (Solana)** for on-chain safety vaults that enforce price conditions
- **Solana Blinks** for one-click transaction signing from anywhere — including X (Twitter)
- **MCP (Model Context Protocol)** for AI orchestration

---

## ✨ Key Features

| Feature | Description |
|---|---|
| 🔒 **Trustless Intents** | Funds are locked in an Anchor vault and only released when your price conditions are met |
| 🌐 **Cross-Chain Native** | Powered by LI.FI SDK for any-to-any swaps across EVM chains and Solana |
| ⚡ **Blink Integration** | Complex cross-chain swaps become shareable one-click links |
| 🤖 **AI Orchestration** | Natural language intent parsing via MCP agent architecture |
| 🛡️ **Slippage Protection** | On-chain slippage guardrails enforced at the smart contract level |
| 🔍 **Non-Custodial** | The AI agent never holds your funds — the vault is always user-owned |

---

## 🏗️ Architecture

```
User Intent (natural language)
        │
        ▼
┌───────────────────┐
│   AI Orchestrator │  ← MCP + TypeScript agent
│  (agent/src/)     │    parses intent, calls LI.FI
└────────┬──────────┘
         │
         ▼
┌───────────────────┐    ┌─────────────────────┐
│   LI.FI SDK       │───▶│  Cross-Chain Bridge  │
│  Route Finder     │    │  (Base → Solana)     │
└───────────────────┘    └──────────┬──────────┘
                                    │
                                    ▼
                         ┌─────────────────────┐
                         │   Anchor Vault      │  ← Safety guardrail
                         │  (on-chain)         │    enforces min amount
                         └──────────┬──────────┘
                                    │
                                    ▼
                         ┌─────────────────────┐
                         │   Solana Blink      │  ← One-click signing
                         │   (shareable link)  │    from X, Telegram, etc.
                         └─────────────────────┘
```

See [`docs/architecture.png`](docs/architecture.png) for the visual diagram.

---

## 📁 Repository Structure

```
/compass-protocol
├── /anchor                     # Solana Smart Contracts (Rust)
│   ├── programs/
│   │   └── compass/
│   │       └── src/
│   │           └── lib.rs      # Safety Vault program
│   ├── tests/
│   │   └── compass.ts          # Simulation & security tests
│   └── Anchor.toml
│
├── /agent                      # AI Orchestrator (TypeScript)
│   ├── src/
│   │   ├── index.ts            # Entry point
│   │   ├── intent-parser.ts    # NL intent → structured intent
│   │   ├── lifi-router.ts      # LI.FI route finding & execution
│   │   └── vault-client.ts     # Anchor vault interactions
│   ├── package.json
│   └── tsconfig.json
│
├── /blinks                     # Solana Actions (Blink API)
│   ├── src/
│   │   └── swap-action.ts      # Blink endpoint definition
│   └── package.json
│
├── /docs
│   └── architecture.png        # Architecture diagram
│
└── README.md
```

---

## 🚀 Quick Start

### Prerequisites

- Node.js 18+
- Rust & Cargo
- Solana CLI
- Anchor CLI 0.30+

### 1. Install Solana Toolchain

```bash
curl -fsSL https://www.solana.new/setup.sh | bash
```

This installs Rust, Solana CLI, and Anchor in one step.

### 2. Clone & Install

```bash
git clone https://github.com/your-username/compass-protocol.git
cd compass-protocol
```

Install agent dependencies:

```bash
cd agent && npm install
```

### 3. Configure Environment

```bash
cp agent/.env.example agent/.env
```

Edit `agent/.env`:

```env
PRIVATE_KEY=your_solana_private_key_base58
RPC_URL=https://api.mainnet-beta.solana.com
LIFI_INTEGRATOR=Compass-Protocol
```

### 4. Build & Deploy the Anchor Program

```bash
cd anchor
anchor build
anchor deploy --provider.cluster devnet
```

Copy the program ID output and update `anchor/programs/compass/src/lib.rs`:

```rust
declare_id!("YOUR_PROGRAM_ID_HERE");
```

### 5. Run the Agent

```bash
cd agent
npm run dev
```

### 6. Run Tests

```bash
cd anchor
anchor test
```

---

## 💡 Usage Example

```typescript
import { CompassAgent } from './agent/src';

const agent = new CompassAgent();

// Express your intent in plain English
const result = await agent.execute(
  "Move my 1 ETH from Base to Solana and buy $BONK with at least 95% of the value"
);

console.log(result.blinkUrl);
// → https://dial.to/?action=solana-action:https://...
// Share this link anywhere — one click to sign
```

---

## 🔐 How the Safety Vault Works

The Anchor program is the security core of Compass. Here's the flow:

1. **Intent Initialization** — User's minimum expected amount is locked into an `IntentAccount` on-chain
2. **Route Execution** — The AI agent routes through LI.FI bridges and DEXes
3. **Fulfillment Check** — The vault verifies the received amount meets the minimum before releasing funds
4. **Slippage Rejection** — If the received amount falls short, the transaction reverts automatically

```rust
// The safety check — enforced at the smart contract level
require!(
    actual_amount >= intent.min_amount_expected,
    CompassError::SlippageTooHigh
);
```

The AI agent is only an orchestrator — it **never has custody** of your funds.

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Smart Contracts | Rust, Anchor Framework, Solana |
| Cross-Chain Routing | LI.FI SDK |
| AI Orchestration | TypeScript, Solana Agent Kit, MCP |
| Blinks / Actions | Solana Actions API |
| Testing | Anchor Tests (Mocha + Chai) |

---

## 🗺️ Roadmap

- [x] Anchor safety vault with slippage protection
- [x] LI.FI cross-chain routing integration
- [x] Solana Agent Kit orchestration
- [x] Blink generation for one-click signing
- [ ] Multi-hop intent support (e.g. ETH → USDC → SOL → $BONK in one intent)
- [ ] Frontend UI for intent composition
- [ ] Intent history & analytics dashboard
- [ ] Support for limit orders as intents
- [ ] Mobile wallet deep-link support

---

## 🤝 Contributing

Pull requests are welcome! For major changes, please open an issue first to discuss what you'd like to change.

1. Fork the repo
2. Create your feature branch: `git checkout -b feature/my-feature`
3. Commit your changes: `git commit -m 'Add my feature'`
4. Push to the branch: `git push origin feature/my-feature`
5. Open a Pull Request

---

## 📄 License

[MIT](LICENSE) — built for the Solana ecosystem.

---

## 🙏 Acknowledgments

- [LI.FI](https://li.fi) — Cross-chain liquidity infrastructure
- [Anchor](https://www.anchor-lang.com/) — Solana smart contract framework
- [Solana Agent Kit](https://github.com/sendaifun/solana-agent-kit) — AI × Solana toolkit
- [Dialect](https://www.dialect.to/) — Solana Blinks infrastructure

---

<p align="center">
  <sub>Built with ⚡ on Solana</sub>
</p>
