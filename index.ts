{
  "name": "compass-agent",
  "version": "1.0.0",
  "description": "AI Orchestrator for Compass Protocol — Intent-Based Cross-Chain Navigator",
  "main": "dist/index.js",
  "scripts": {
    "dev": "ts-node src/index.ts",
    "build": "tsc",
    "start": "node dist/index.js"
  },
  "dependencies": {
    "@coral-xyz/anchor": "^0.30.0",
    "@lifi/sdk": "^3.0.0",
    "@solana/web3.js": "^1.91.0",
    "dotenv": "^16.4.5",
    "solana-agent-kit": "^1.3.0"
  },
  "devDependencies": {
    "@types/node": "^20.0.0",
    "ts-node": "^10.9.2",
    "typescript": "^5.4.0"
  }
}
