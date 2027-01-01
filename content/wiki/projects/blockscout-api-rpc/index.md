---
title: BlockScout API
summary: The JSON-RPC API of Blockscout's ETC and Mordor explorers, a read-mostly subset of the eth_ methods at /api/eth-rpc, rate limited without a key.
status: draft
categories: [rpc]
links:
  - {kind: homepage, url: https://docs.blockscout.com/devs/apis/rpc/eth-rpc}
sources:
  - {url: https://docs.blockscout.com/devs/apis/rpc/eth-rpc, title: Blockscout ETH RPC API, date: 2026-11-20}
  - {url: https://etc.blockscout.com/api/eth-rpc, title: Probe of etc.blockscout.com/api/eth-rpc, date: 2026-11-20}
  - {url: https://etc-mordor.blockscout.com/api/eth-rpc, title: Probe of etc-mordor.blockscout.com/api/eth-rpc, date: 2026-11-20}
  - {url: https://github.com/ethereumclassic/ethereumclassic.github.io/pull/1042, title: ethereumclassic.github.io pull request 1042, date: 2022-12-21}
rpc:
  endpoints:
    - {url: https://etc.blockscout.com/api/eth-rpc}
    - {url: https://etc-mordor.blockscout.com/api/eth-rpc, network: mordor}
  rateLimits: Rate limited without a key, with higher limits through dev.blockscout.com
seeAlso: [blockscout]
---

Blockscout's ETC and Mordor explorers offer a JSON-RPC API at `/api/eth-rpc`, covering `eth_blockNumber`, `eth_call`, `eth_getLogs`, `eth_sendRawTransaction` and other common read methods ([docs](https://docs.blockscout.com/devs/apis/rpc/eth-rpc)). It works without a key at a limited rate, and [dev.blockscout.com](https://dev.blockscout.com) offers higher limits.
