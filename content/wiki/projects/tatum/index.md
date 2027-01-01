---
title: Tatum
summary: "Developer platform with Ethereum Classic mainnet and testnet RPC gateways, including debug and trace methods."
status: draft
categories: [rpc]
links:
  - {kind: homepage, url: https://tatum.io}
  - {kind: docs, url: https://docs.tatum.io/reference/rpc-ethereum-classic}
sources:
  - https://docs.tatum.io/reference/rpc-ethereum-classic
  - https://ethereum-classic-mainnet.gateway.tatum.io
  - {url: https://ethereum-classic-testnet.gateway.tatum.io, title: Probe of the Tatum ETC testnet gateway, date: 2026-11-20}
added: 2026-10-28
rpc:
  endpoints:
    - {url: https://ethereum-classic-mainnet.gateway.tatum.io}
    - {url: https://ethereum-classic-testnet.gateway.tatum.io, network: mordor}
  rateLimits: An x-api-key header from a free account, 5 requests a minute without one
---

Tatum documents an ETC mainnet gateway and an "Ethereum Classic Testnet" gateway whose explorer link points to Mordor, both sent with an `x-api-key` header ([docs](https://docs.tatum.io/reference/rpc-ethereum-classic)). Both also answer without a key, at 5 requests a minute.
