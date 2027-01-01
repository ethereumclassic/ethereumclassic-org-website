---
title: Retc
summary: "Rust client for Ethereum Classic and Mordor, built on unmodified upstream Reth with its own Proof of Work sync, mining and ETC rules."
status: draft
categories: [client]
links:
  - {kind: repo, url: https://github.com/reth-etc/retc}
  - {kind: github, url: https://github.com/reth-etc}
trust:
  openSource:
    repo: https://github.com/reth-etc/retc
client:
  language: Rust
  syncModes: [full, archive]
  wasp: branch
sources:
  - {url: https://github.com/reth-etc/retc, title: reth-etc/retc}
  - {url: https://github.com/reth-etc/retc/releases, title: Retc releases}
  - {url: https://github.com/reth-etc/retc/releases/tag/v0.1.0, title: Retc v0.1.0, date: 2026-12-31}
  - {url: https://github.com/reth-etc/retc/blob/main/docs/architecture/README.md, title: Retc architecture and known limitations}
  - {url: https://cc.ethereumclassic.org/calls/65, title: Ethereum Classic Community Call 65, date: 2026-12-28}
added: 2026-12-28
platforms: [linux, macos]
relations:
  maintainedBy: [diego-ll]
seeAlso: [core-geth, geth-classic, fukuii, nethermind-etc-plugin, besu-etc-plugin]
---

Retc runs Ethereum Classic and Mordor on [Reth](https://github.com/paradigmxyz/reth), an Ethereum client written in Rust. Reth has no Proof of Work, so Retc brings its own sync, Etchash checks and mining and leaves Reth's code unmodified. It is offered under the Apache 2.0 and MIT licences.

The project calls it new code that should be treated as experimental. The first release, v0.1.0, came out on 2026-12-31 with binaries for Linux and for Macs with Apple silicon. Building it from source takes Rust 1.100 or newer. It has no snap sync. A node either replays the chain from genesis or starts from a snapshot the project publishes with `retc download`.

Miners connect through `eth_getWork` and `eth_submitWork`. The rules for Wasp ([ECIP-1132](https://ecips.ethereumclassic.org/ECIPs/ecip-1132)) are on the `forks/wasp` branch. The [PQAI page](/pqai/#retc) has the commands.
