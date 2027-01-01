---
title: thirdweb
summary: Web3 development platform whose RPC service answers for Ethereum Classic at a per-chain address, meant to be used with a client id.
status: draft
categories: [rpc]
links:
  - {kind: homepage, url: https://thirdweb.com}
  - {kind: docs, url: https://thirdweb.com/ethereum-classic}
sources:
  - https://thirdweb.com/ethereum-classic
  - https://61.rpc.thirdweb.com
  - https://chainlist.org/chain/61
  - {url: https://thirdweb.com/mordor-testnet, title: thirdweb Mordor Testnet, date: 2026-11-20}
added: 2026-11-19
rpc:
  endpoints:
    - {url: https://61.rpc.thirdweb.com}
    - {url: https://63.rpc.thirdweb.com, network: mordor, archive: true}
---

thirdweb lists `https://61.rpc.thirdweb.com` on its [Ethereum Classic](https://thirdweb.com/ethereum-classic) page and `https://63.rpc.thirdweb.com` on its [Mordor](https://thirdweb.com/mordor-testnet) page, meant to be used with a client id. When we tried it on 2026-11-20, the mainnet address did not return block data.
