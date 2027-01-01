---
title: SwiftNodes
summary: "Flat-rate multi-chain RPC provider with no KYC and an Ethereum Classic endpoint, free tier included."
status: draft
categories: [rpc]
links:
  - {kind: homepage, url: https://swiftnodes.io}
  - {kind: docs, url: https://swiftnodes.io/ethereum-classic-rpc}
sources:
  - https://swiftnodes.io/ethereum-classic-rpc
  - https://swiftnodes.io/etc-rpc
  - https://rpc.swiftnodes.io/rpc/etc
  - {url: https://rpc.swiftnodes.io/rpc/etc-mordor, title: Probe of the SwiftNodes Mordor path, date: 2026-11-20}
  - https://github.com/ethereumclassic/ethereumclassic.github.io/pull/1695
added: 2026-10-28
rpc:
  endpoints:
    - {url: https://rpc.swiftnodes.io/rpc/etc, archive: false}
    - {url: https://rpc.swiftnodes.io/rpc/etc-mordor, network: mordor}
  rateLimits: Documented with a free key, 250,000 requests a month at 20 a second, and a shared demo key limited to 2 requests a second
---

SwiftNodes documents ETC mainnet at `https://rpc.swiftnodes.io/rpc/etc?key=YOUR_API_KEY` and Mordor, "chain ID 63", at `https://rpc.swiftnodes.io/rpc/etc-mordor?key=YOUR_API_KEY`, with WebSocket twins under `/ws/` ([ETC page](https://swiftnodes.io/ethereum-classic-rpc)). Its free plan gives 250,000 requests a month at 20 a second. Both paths also answer without a key, on a tightly limited demo plan.
