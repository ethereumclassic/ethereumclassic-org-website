---
title: SolidRPC
aliases: [Solid RPC]
summary: "Managed multi-chain RPC provider with an Ethereum Classic mainnet endpoint behind an API key, free plan included."
status: draft
categories: [rpc]
links:
  - {kind: homepage, url: https://solidrpc.io/}
  - {kind: docs, url: https://solidrpc.io/docs/chains/ethereum-classic}
  - {kind: github, url: https://github.com/SolidRPC}
  - {kind: x, url: https://x.com/solidrpc}
sources:
  - {url: https://solidrpc.io/docs/chains/ethereum-classic, title: SolidRPC Ethereum Classic guide, date: 2026-12-31}
  - {url: https://solidrpc.io/pricing, title: SolidRPC pricing, date: 2026-12-31}
  - https://github.com/ethereumclassic/ethereumclassic.github.io/pull/1712
added: 2026-12-31
rpc:
  endpoints:
    - {url: https://rpc.solidrpc.io/evm/61}
  archive: false
  rateLimits: An API key is required. The free plan gives 10,000 responses a day at 10 a second
---

SolidRPC documents ETC mainnet, chain ID 61, at `https://rpc.solidrpc.io/YOUR_API_KEY/evm/61`. Ethereum Classic is served by full nodes, so old state is not available, and neither are the trace and debug methods ([guide](https://solidrpc.io/docs/chains/ethereum-classic)). The company's keyless public endpoint does not carry chain 61.
