---
title: RouteMesh
aliases: [routeme.sh]
summary: RPC routing service that spreads requests across several providers, with free community endpoints for Ethereum Classic and Mordor and keyed paid access.
status: draft
categories: [rpc]
links:
  - {kind: homepage, url: https://routeme.sh}
sources:
  - https://routeme.sh
  - https://chainlist.org/chain/61
  - {url: https://routeme.sh/chain/evm/61-ethereum-classic, title: RouteMesh Ethereum Classic, date: 2026-11-20}
  - {url: https://routeme.sh/chain/evm/63-mordor, title: RouteMesh Mordor, date: 2026-11-20}
added: 2026-11-19
rpc:
  endpoints:
    - {url: https://lb.routeme.sh/rpc/evm/61}
    - {url: https://lb.routeme.sh/rpc/evm/63, network: mordor}
  rateLimits: The free community endpoints are rate limited per caller, with higher limits behind a free sign-up
---

RouteMesh lists a "Free Community Endpoint" for each chain, `https://lb.routeme.sh/rpc/evm/61` and `https://lb.routeme.sh/rpc/evm/63`, and says

> This endpoint routes read requests to community-run public RPC nodes across multiple regions.

Transactions go to its premium providers ([ETC](https://routeme.sh/chain/evm/61-ethereum-classic), [Mordor](https://routeme.sh/chain/evm/63-mordor)). The free endpoints are tightly rate limited.
