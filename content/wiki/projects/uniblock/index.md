---
title: Uniblock
summary: A multi-provider RPC router with an Ethereum Classic mainnet JSON-RPC endpoint, picked by chain id and sent with an API key.
status: draft
categories: [rpc]
links:
  - {kind: homepage, url: https://www.uniblock.dev}
  - {kind: docs, url: https://docs.uniblock.dev/reference/jsonrpc/61/ethereum-classic-overview}
  - {kind: app, url: https://dashboard.uniblock.dev, label: Dashboard}
sources:
  - {url: https://docs.uniblock.dev/reference/jsonrpc/61/ethereum-classic-overview, title: Uniblock Ethereum Classic (ETC) Overview, date: 2026-11-20}
  - {url: https://api.uniblock.dev/uni/v1/json-rpc?chainId=61, title: Probe of the Uniblock ETC endpoint, date: 2026-11-20}
  - {url: https://www.comparenodes.com/protocols/ethereum-classic/, title: CompareNodes Ethereum Classic providers, date: 2026-11-20}
added: 2026-11-20
rpc:
  endpoints:
    - {url: "https://api.uniblock.dev/uni/v1/json-rpc?chainId=61"}
  rateLimits: An x-api-key header from a Uniblock project, keyless calls share a documentation project capped at 1,000 compute units a second
---

Uniblock routes JSON-RPC calls to several upstream providers behind one URL. For Ethereum Classic mainnet, callers POST to `https://api.uniblock.dev/uni/v1/json-rpc?chainId=61` with an `x-api-key` header ([docs](https://docs.uniblock.dev/reference/jsonrpc/61/ethereum-classic-overview)). The page lists debug and trace method groups. Uniblock has no Mordor route.
