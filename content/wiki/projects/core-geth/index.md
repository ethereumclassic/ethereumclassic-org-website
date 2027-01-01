---
title: Core-Geth
summary: Go client for Ethereum Classic and the Mordor testnet, a downstream of go-ethereum that merges upstream releases, maintained by Diego LL.
status: draft
categories: [client]
links:
  - {kind: homepage, url: https://etclabscore.github.io/core-geth}
  - {kind: docs, url: https://etclabscore.github.io/core-geth/getting-started/installation/}
  - {kind: discord, url: https://discord.gg/xQY3MTUTYd}
  - {kind: repo, url: https://github.com/etclabscore/core-geth}
  - {kind: docs, url: https://etclabscore.github.io/core-geth/JSON-RPC-API, label: JSON-RPC API}
platforms: [linux, macos, windows]
trust:
  openSource:
    repo: https://github.com/etclabscore/core-geth
    license: LGPL-3.0
client:
  language: Go
  license: LGPL-3.0
  syncModes: [snap, full, archive]
  wasp: branch
sources:
  - {url: https://github.com/etclabscore/core-geth, title: etclabscore/core-geth}
  - {url: https://github.com/etclabscore/core-geth/releases/tag/v1.12.23, title: Argos (v1.12.23), date: 2026-08-14}
  - {url: https://raw.githubusercontent.com/etclabscore/core-geth/master/cmd/utils/flags.go, title: core-geth command line flags}
  - {url: https://medium.com/etc-core/core-geth-a-distribution-of-go-ethereum-with-many-flavors-a80fc29ca17a, title: "Core-Geth, a distribution of go-ethereum with many flavors", date: 2020-03-05}
  - {url: https://medium.com/etc-core/migrating-from-parity-to-core-geth-d39606ad00c2, title: Migrating from Parity to Core-Geth, date: 2020-05-21}
  - {url: https://etccooperative.org/posts/2021-12-22-coop-now-funding-core-geth, title: ETC Cooperative now funding Core-Geth, date: 2021-12-22}
  - {url: https://ecips.ethereumclassic.org/ECIPs/ecip-1100, title: ECIP-1100 MESS}
  - {url: https://ethereumclassic.org/blog/2026-10-15-run-your-own-etc-node-part-1-build-core-geth-from-source/, title: "Your First Ethereum Classic Node, Part 1", date: 2026-10-15}
relations:
  forkOf: [multi-geth]
  maintainedBy: [diego-ll]
---

Core-Geth is a downstream of [go-ethereum](https://github.com/ethereum/go-ethereum) that keeps the upstream RPC, CLI and storage layout while adding configuration for Ethereum Classic, the Mordor testnet and other proof-of-work chains. Ethereum Classic Core announced it on 2020-03-05 as a distribution of go-ethereum. On 2020-05-21 ETC Labs Core published a guide for node operators moving from Parity to Core-Geth.

The [[etc-cooperative]] announced on 2021-12-22 that it was funding Core-Geth development. [[diego-ll]] maintains the client today. Releases ship from the `etclabscore/core-geth` repository under the LGPL-3.0, with builds for Linux, macOS, Windows and several ARM targets. The latest release at the time of writing is v1.12.23, published on 2026-08-14, which backports go-ethereum's delayed p2p message decoding.

The client syncs in snap or full mode and keeps full history with `--gcmode archive`. The [[ecip-1100]] text uses `etclabscore/core-geth` as its reference implementation of MESS.

Work on Wasp ([ECIP-1132](https://ecips.ethereumclassic.org/ECIPs/ecip-1132)) is on the `forks/wasp` branch and in no release as of 2026-12-28. Most nodes on the network run Core-Geth, and the [PQAI page](/pqai/) has the commands for the other four.
