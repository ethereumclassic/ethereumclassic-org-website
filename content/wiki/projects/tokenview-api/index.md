---
title: TokenView API
summary: Tokenview's paid data API for 120+ chains, with an Ethereum Classic product for blocks, transactions, balances, tokens, address tracking and broadcasting.
status: stub
categories: [rpc]
links:
  - {kind: homepage, url: https://services.tokenview.io}
  - {kind: docs, url: https://services.tokenview.io/en/product/api/etc, label: ETC API}
sources:
  - {url: https://services.tokenview.io, title: Tokenview API services}
  - {url: https://services.tokenview.io/en/product/api/etc, title: Tokenview ETC API}
rpc:
  endpoints:
    - {url: https://services.tokenview.io/vipapi/nodeservice/etc}
  rateLimits: An apikey query parameter, with a free trial and paid plans from $49
---

Tokenview sells blockchain data APIs, node access and webhooks under one API key, with a free trial and paid plans from $49 ([services](https://services.tokenview.io)). Its ETC page lists blockchain, address tracking, node service, market and raw transaction APIs. These cover balances, transactions, tokens, contracts and logs, and can broadcast transactions ([ETC API](https://services.tokenview.io/en/product/api/etc)).

Its node service docs give the ETC JSON-RPC address as `https://services.tokenview.io/vipapi/nodeservice/etc?apikey={apikey}`.
