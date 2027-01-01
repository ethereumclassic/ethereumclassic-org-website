---
title: GetBlock
summary: Hosted node provider with shared and dedicated Ethereum Classic RPC endpoints.
status: draft
categories: [rpc]
links:
  - {kind: homepage, url: https://getblock.io}
  - {kind: docs, url: https://docs.getblock.io/api-reference/ethereum-classic-etc}
sources:
  - https://getblock.io/nodes/etc/
  - {url: https://docs.getblock.io/api-reference/ethereum-classic-etc.md, title: GetBlock Ethereum Classic API reference, date: 2026-11-20}
added: 2026-10-28
rpc:
  rateLimits: An access token in the URL from a free account, 40,000 requests a day
---

GetBlock documents shared ETC endpoints in its Frankfurt region at `https://shared.eu-central-1.getblock.io/<ACCESS-TOKEN>/`, for mainnet and for Mordor, chain 63, which its supported networks table lists ([docs](https://docs.getblock.io/api-reference/ethereum-classic-etc.md)). The free plan gives 40,000 requests a day.
