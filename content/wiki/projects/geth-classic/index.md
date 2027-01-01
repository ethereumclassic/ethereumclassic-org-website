---
title: Getc
aliases: [Go Ethereum Classic, Geth Classic, go-ethereum-classic]
summary: "Go ETC client by Diego LL that tracks upstream go-ethereum and adds native ETC mainnet (--classic) and Mordor support."
status: draft
categories: [client]
links:
  - {kind: homepage, url: https://go-ethereum-classic.github.io/go-ethereum-classic/}
  - {kind: repo, url: https://github.com/go-ethereum-classic/go-ethereum-classic}
  - {kind: github, url: https://github.com/go-ethereum-classic}
sources:
  - https://github.com/go-ethereum-classic/go-ethereum-classic
  - https://github.com/go-ethereum-classic/go-ethereum-classic/releases
  - {url: https://github.com/go-ethereum-classic/go-ethereum-classic/releases/tag/v1.17.12-etc.1, title: v1.17.12-etc.1, date: 2026-12-23}
  - https://go-ethereum-classic.github.io/go-ethereum-classic/
added: 2026-10-28
platforms: [linux, macos, windows]
trust:
  openSource:
    repo: https://github.com/go-ethereum-classic/go-ethereum-classic
    license: LGPL-3.0
client:
  language: Go
  license: LGPL-3.0
  syncModes: [snap, full, archive]
  wasp: branch
relations:
  maintainedBy: [diego-ll]
seeAlso: [core-geth, fukuii, retc, nethermind-etc-plugin, besu-etc-plugin]
---

Getc, short for Go Ethereum Classic, is a fork of [go-ethereum](https://github.com/ethereum/go-ethereum) that follows its current releases and adds the rules of Ethereum Classic and Mordor. [[diego-ll]] maintains it, as well as [[core-geth]], which is based on an older go-ethereum. The Classic Geth releases of 2016 to 2019 came from an earlier, separate fork.

Version v1.17.12-etc.1 was released on 2026-12-23 for Linux, macOS and Windows. It targets a block gas limit of 8 million when mining and adds the `trace_` API. The consensus rules did not change.

It opens a data directory made by Core-Geth with its default settings without a new sync, but its first start rewrites the stored settings, so back the directory up first. Set `--datadir`, since the default folder is the one ordinary Geth uses. The rules for Wasp ([ECIP-1132](https://ecips.ethereumclassic.org/ECIPs/ecip-1132)) are on the `forks/wasp` branch and in no release yet. The [PQAI page](/pqai/#geth-classic) has the commands.
