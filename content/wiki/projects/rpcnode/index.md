---
title: RpcNode
aliases: [rpcnode.dev]
summary: A managed node provider with private Ethereum Classic mainnet and Mordor endpoints over HTTPS and WebSocket, free plan included.
status: draft
categories: [rpc]
links:
  - {kind: homepage, url: https://rpcnode.dev}
  - {kind: docs, url: https://rpcnode.dev/rpc/etc, label: Ethereum Classic RPC}
  - {kind: app, url: https://cabinet.rpcnode.dev, label: Cabinet}
sources:
  - {url: https://rpcnode.dev/rpc/etc, title: RpcNode Ethereum Classic RPC provider, date: 2026-11-20}
  - {url: https://rpcnode.dev/pricing, title: RpcNode pricing, date: 2026-11-20}
  - {url: https://etc-mainnet.rpcnode.dev, title: Probe of the RpcNode ETC host, date: 2026-11-20}
  - {url: https://www.comparenodes.com/protocols/ethereum-classic/, title: CompareNodes Ethereum Classic providers, date: 2026-11-20}
added: 2026-11-20
rpc:
  archive: true
  rateLimits: An endpoint key in the URL from a free account, 15M credits a month at 15 requests a second
---

RpcNode sells ETC access on managed full nodes, with one URL per environment and the key in the path ([ETC page](https://rpcnode.dev/rpc/etc)).

> Mainnet https://etc-mainnet.rpcnode.dev/YOUR-ENDPOINT-UUID ... 61
> Mordor Testnet https://etc-mordor.rpcnode.dev/YOUR-ENDPOINT-UUID ... 63

Both have `wss://` twins for subscriptions. The page says calls that need history, such as old state or debug and trace methods, go to archive nodes on the same URL. Billing is in credits per method, and the free plan gives 15M credits a month at 15 requests a second with no card ([pricing](https://rpcnode.dev/pricing)).

Every call needs a key.
