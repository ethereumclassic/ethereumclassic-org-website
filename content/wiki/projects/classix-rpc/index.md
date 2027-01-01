---
title: Classix RPC Gateway
aliases: [rpc.classix.dev]
summary: Public keyless JSON-RPC endpoint for ETC mainnet, run by Classix behind regional gateways.
status: draft
categories: [rpc]
links:
  - {kind: homepage, url: https://classix.dev}
  - {kind: app, url: https://rpc.classix.dev, label: Mainnet RPC}
  - {kind: github, url: https://github.com/classix-dev}
sources:
  - https://rpc.classix.dev
  - https://classix.dev
added: 2026-10-28
rpc: {endpoints: [{url: https://rpc.classix.dev, archive: true}]}
relations:
  maintainedBy: [classix]
---

[[classix]] runs a free public RPC endpoint for Ethereum Classic mainnet at `https://rpc.classix.dev`. It needs no key or account, so you can add it to a wallet or call it from an app.

It serves archive state too, so it can return an address's balance at any past block. Historical contract calls need a key.
