---
title: Core-Geth
summary: Go client for Ethereum Classic, forked from go-ethereum.
categories: [client]
status: stable
aliases: [core geth, CoreGeth]
links:
  - { kind: repo, url: https://github.com/etclabscore/core-geth }
platforms: [linux, macos, windows]
trust:
  openSource: { repo: https://github.com/etclabscore/core-geth, license: LGPL-3.0 }
client:
  language: Go
  syncModes: [snap, full, archive]
relations:
  maintainedBy: [etc-cooperative]
  implements: [ecip-1099]
added: 2019-10-08
sources:
  - { url: "https://blog.slock.it/hard-fork-specification-24b889e70703", title: Hard fork specification, date: 2016-07-15 }
---

Core-Geth implements [[ecip-1099]] and activated it at [[thanos]]. The 2016 [fork specification](https://blog.slock.it/hard-fork-specification-24b889e70703) came first.

## Sync Modes

Snap, full and archive.
