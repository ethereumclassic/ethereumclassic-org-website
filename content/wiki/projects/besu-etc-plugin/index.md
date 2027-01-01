---
title: Betc
aliases: [Besu ETC Plugin]
summary: "Plugin that adds Ethereum Classic protocol rules to Hyperledger Besu, so Besu can sync and validate ETC."
status: draft
categories: [client]
links:
  - {kind: repo, url: https://github.com/besu-etc/besu-etc-plugin}
  - {kind: github, url: https://github.com/besu-etc}
sources:
  - https://github.com/besu-etc/besu-etc-plugin
  - https://github.com/besu-etc/besu-etc-plugin/releases
  - {url: https://github.com/besu-etc/besu-etc-plugin/releases/tag/26.6.1-etc, title: 26.6.1-etc, date: 2026-07-03}
added: 2026-10-28
platforms: [linux, macos, windows]
client:
  language: Java
  syncModes: [snap]
  wasp: none
relations:
  maintainedBy: [diego-ll]
seeAlso: [core-geth, geth-classic, fukuii, retc, nethermind-etc-plugin]
---

Betc is the Besu ETC Plugin. It adds the rules of Ethereum Classic and Mordor to [Besu](https://github.com/hyperledger/besu), an Ethereum client written in Java. It needs extension points that upstream Besu does not have, so the archives carry a Besu built from the [besu-etc/besu](https://github.com/besu-etc/besu) fork.

Version 26.6.1-etc was released on 2026-07-03 and covers the rules up to Spiral. It is built on Besu 26.6.1, the last line before Besu removed Proof of Work. A pre-release of the plugin on a newer Besu, with its own Proof of Work checks, is on the same page. Neither has support for Wasp ([ECIP-1132](https://ecips.ethereumclassic.org/ECIPs/ecip-1132)) yet.
