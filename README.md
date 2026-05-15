# Oracle Nexus | Decentralized Price Feeds 

> A Time-Weighted Average Price (TWAP) Oracle framework for the Soroban ecosystem.

[![Built with Soroban](https://img.shields.io/badge/Built_with-Soroban-blue.svg)](https://soroban.stellar.org/)
[![Turborepo](https://img.shields.io/badge/Monorepo-Turborepo-ef4444.svg)](https://turbo.build/)

DeFi primitives like Lending Markets and Synthetics require robust, flash-loan-resistant price feeds. **Oracle Nexus** provides a standard for Time-Weighted Average Price (TWAP) calculation on Soroban. By maintaining a cumulative price accumulator on-chain, DeFi protocols can confidently query average asset prices over a specific time window, mathematically neutralizing oracle manipulation attacks.


##  Architecture (Monorepo)
* `packages/contracts` (Rust): The TWAP Oracle Registry. Maintains historical price accumulators.
* `packages/node-publisher` (Node.js/TS): An off-chain worker that polls external API data (e.g., CoinGecko) and submits XDR transactions to the registry.
* `packages/explorer-ui` (Next.js 14): A dashboard displaying active price feeds and network health.

## Quick Start
### Prerequisites
* Node.js (v20+)
* Rust (v1.85+) with `wasm32-unknown-unknown` target installed.

### Build & Run
```bash
npm install
npm run build
npm run dev
```
## Contributing
See CONTRIBUTING.md for branch formatting, PR templates, and a list of good first issues.