---
title: Netc
aliases: [Nethermind ETC Plugin]
summary: "Plugin that adds ETC mainnet (chain 61) and Mordor support to the Nethermind client, run with --config classic."
status: draft
categories: [client]
links:
  - {kind: repo, url: https://github.com/nethermindEtc/nethermind-etc-plugin}
  - {kind: github, url: https://github.com/nethermindEtc}
sources:
  - https://github.com/nethermindEtc/nethermind-etc-plugin
  - https://github.com/nethermindEtc/nethermind-etc-plugin/releases
  - {url: https://github.com/nethermindEtc/nethermind-etc-plugin/releases/tag/v2.3.0.2, title: v2.3.0.2, date: 2026-12-09}
added: 2026-10-28
platforms: [linux, macos, windows]
trust:
  openSource:
    repo: https://github.com/nethermindEtc/nethermind-etc-plugin
    license: GPL-3.0
client:
  language: "C#"
  license: GPL-3.0
  syncModes: [snap, full]
  wasp: branch
relations:
  maintainedBy: [diego-ll]
seeAlso: [core-geth, geth-classic, fukuii, retc, besu-etc-plugin]
---

Netc is the Nethermind ETC Plugin. It teaches [Nethermind](https://github.com/NethermindEth/nethermind), an Ethereum client written in C#, the rules of Ethereum Classic and Mordor. Each release comes as the plugin alone and as a bundle with Nethermind for Linux, macOS and Windows.

Version v2.3.0.2 was released on 2026-12-09, built on Nethermind 2.3.0. It fixes two consensus errors on ETC mainnet, and its notes recommend the upgrade for every mainnet node. The `classic` and `mordor` configurations use snap sync and serve JSON-RPC on 127.0.0.1:8545.

Miners connect through `eth_getWork` and `eth_submitWork`. The rules for Wasp ([ECIP-1132](https://ecips.ethereumclassic.org/ECIPs/ecip-1132)) are on the `forks/wasp` branch and in no release yet. The [PQAI page](/pqai/#nethermind-etc-plugin) has the commands.
