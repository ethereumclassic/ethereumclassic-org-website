---
title: NOWNodes
summary: A node-as-a-service provider with shared and dedicated Ethereum Classic mainnet RPC, WebSocket, Blockbook and archive access behind an API key.
status: stub
categories: [rpc]
links:
  - {kind: homepage, url: https://nownodes.io/nodes/ethereum-classic-etc, label: Ethereum Classic node}
  - {kind: docs, url: https://docs.nownodes.io/etc}
rpc:
  endpoints:
    - {url: https://etc.nownodes.io}
  archive: true
  rateLimits: Free START plan up to 100,000 requests per month, API key required
sources:
  - {url: https://nownodes.io/nodes/ethereum-classic-etc, title: NOWNodes Ethereum Classic}
  - {url: https://docs.nownodes.io/etc, title: NOWNodes ETC docs}
---

NOWNodes sells shared and dedicated access to Ethereum Classic mainnet nodes ([NOWNodes](https://nownodes.io/nodes/ethereum-classic-etc)). For ETC it lists JSON-RPC, WebSocket subscriptions, a Blockbook API for indexed address and transaction lookups, a debug and trace API, and archive mode for historical state and logs. Requests need an API key from the dashboard, and the free START plan allows up to 100,000 requests a month ([docs](https://docs.nownodes.io/etc)).

The mainnet endpoint is `https://etc.nownodes.io` with the key in an `api-key` header ([docs](https://docs.nownodes.io/etc/mainnet/evm/eth-chainid/)). NOWNodes lists no Mordor node.
