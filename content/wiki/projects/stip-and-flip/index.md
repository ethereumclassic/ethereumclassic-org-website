---
title: Stip&Flip
summary: A synthetic asset protocol on ETC where Stip and Flip tokens track an asset's price long or short, backed only by ETC and priced by its own funded oracles.
status: draft
categories: [dapp]
links:
  - {kind: app, url: https://sf.exchange/swap}
  - {kind: docs, url: https://docs.sf.exchange}
  - {kind: x, url: https://x.com/StipFlip}
  - {kind: repo, url: https://github.com/stip-flip/sf-contracts, label: Contracts}
  - {kind: github, url: https://github.com/stip-flip}
trust:
  openSource:
    repo: https://github.com/stip-flip
  verifiedContracts: ["0x6ab9bab8f3c36a1b7db4b5cac8e122c9f5ceb4a6"]
  testSuite: https://github.com/stip-flip/sf-contracts/tree/main/test
lifecycle:
  status: retired
  since: 2025-05-22
added: 2024-07-12
dapp:
  kinds: [finance]
  chains: [Ethereum Classic, Mordor]
sources:
  - {url: https://github.com/stip-flip/docs/blob/main/src/docs/key_points.md, title: Stip & Flip key points}
  - {url: https://github.com/stip-flip/sf-contracts, title: The S&F contracts}
  - {url: https://github.com/stip-flip/sf-contracts/tree/main/addresses/61, title: S&F ETC mainnet addresses}
  - {url: https://etc.blockscout.com/address/0x6ab9bab8f3c36a1b7db4b5cac8e122c9f5ceb4a6, title: Stip-BTC² on ETC Blockscout}
---

Decentralized, permissionless synthetic trading.
Trade anything, long or short, with or without leverage, and zero liquidation risk.

Listed by So Tachi.

Stip&Flip deploys pools where each synthetic is fully backed by ETC and carries a funding rate, and anyone can open a pool for a new price feed without governance ([key points](https://github.com/stip-flip/docs/blob/main/src/docs/key_points.md)). The docs say the project chose ETC for its censorship resistance and avoids bridges, citing the ETCSwap bridge as an example of the risk. Oracles are paid from pool fees so that oracle rewards grow with the pool's value. The [contracts repository](https://github.com/stip-flip/sf-contracts), started on 2024-06-11, holds address lists for ETC mainnet (chain 61) and Mordor (chain 63), and the verified Stip-BTC² synthetic sits on [ETC Blockscout](https://etc.blockscout.com/address/0x6ab9bab8f3c36a1b7db4b5cac8e122c9f5ceb4a6).
