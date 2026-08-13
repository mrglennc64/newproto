# Canonical contract lineage

Chosen per DECISIONS.md #3. Target chain: Monad testnet (chainId 10143, RPC `testnet-rpc.monad.xyz`). Deployer wallet `0xFa40EF875332bE30D7fAF3800Aa89B7689FC0AB4` — needs faucet MON before any deploy. On-chain anchoring ships behind a feature flag (Phase 3) and never appears in legal exports.

| Contract | Origin | Role |
|---|---|---|
| `SplitManager.sol` | soundprotocol-simulator | On-chain split sheets keyed by ISRC, basis-point percentages, multi-sig approval |
| `TrapRoyaltiesESeal.sol` | BTB repo | Judicial-grade E-Seal: doc hash + audio hash + timestamp + signer records |
| `BeatTemplate.sol` | soundprotocol-simulator | Beat NFT → vocal takes → community vote (on-chain twin of BTB's release workflow; Phase 4+) |

All `BlessToken.sol` variants are deliberately excluded (parked until token plans are real).
