---
title: ETC-Network.info
summary: An independently run set of ETC services with a public Geth RPC endpoint in Austria, a Mordor endpoint, explorers, a node map and a fork monitor.
iconBackground: dark
aliases: [ETC-Network.info ERIGON AT, ETC-Network.info GETH AT, ETC-Network.info BESU DE, ETC-Network.info erigon DE, ETC-Network.info GETH DE, ETC-Network.info GETH (Mordor), ETC-Network.info BlockScout, ETC-Network.info Alethio, ETC-Network.info Expedition]
status: draft
categories: [explorer, rpc]
links:
  - {kind: homepage, url: https://www.etc-network.info, label: ETC Network Info}
  - {kind: app, url: https://explorer-alethio.etc-network.info/, label: Alethio}
  - {kind: app, url: https://explorer-expedition.etc-network.info/?network=Ethereum+Classic+at+etc-network.info+BESU+-+DE, label: Expedition}
  - {kind: app, url: https://status.etc-network.info/, label: Status}
  - {kind: app, url: https://nodes.etc-network.info, label: Nodes}
  - {kind: app, url: https://fork-monitor.etc-network.info, label: Fork monitor}
  - {kind: telegram, url: https://t.me/mariomichel, label: Operator on Telegram}
rpc:
  endpoints:
    - {url: https://geth-at.etc-network.info, label: GETH AT}
    - {url: https://geth-mordor.etc-network.info, network: mordor, label: GETH (Mordor)}
explorer:
  endpoints:
    - {url: https://explorer-alethio.etc-network.info/, label: Alethio}
    - {url: https://explorer-expedition.etc-network.info/?network=Ethereum+Classic+at+etc-network.info+BESU+-+DE, label: Expedition}
    - {url: https://explorer-expedition.etc-network.info/?network=Ethereum+Classic+at+etc-network.info+GETH+Mordor, network: mordor, label: Expedition}
sources:
  - {url: https://etc-network.info/, title: ETC Network Info, date: 2026-10-28}
  - {url: https://etc-network.info/rpc/etc-61/, title: ETC Network Info RPC for Ethereum Classic, date: 2026-10-28}
  - {url: https://etc-network.info/rpc/mordor-63/, title: ETC Network Info RPC for Mordor, date: 2026-10-28}
  - {url: https://etc-network.info/explorer/, title: ETC Network Info explorers, date: 2026-10-28}
---

The site calls itself "A small site to help you navigate services provided by etc-network.info for the Ethereum Classic Network". It offers public RPC endpoints for mainnet (chain 61) and Mordor (chain 63) ([mainnet RPC](https://etc-network.info/rpc/etc-61/), [Mordor RPC](https://etc-network.info/rpc/mordor-63/)) and Alethio and Expedition [explorers](https://etc-network.info/explorer/). The [home page](https://etc-network.info/) also links a Grafana dashboard for a Geth node, a node viewer, a whale tracker, a mainnet fork monitor, a Remix IDE instance, a status page and a donation page, with a single Telegram contact.
