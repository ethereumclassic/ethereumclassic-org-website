---
title: Fukuii
summary: "Scala 3 execution client from Chippr Robotics, a continuation of IOHK's Mantis, that runs Ethereum Classic and Mordor natively with Etchash proof of work."
status: draft
categories: [client]
links:
  - {kind: homepage, url: https://fukuii.com}
  - {kind: repo, url: https://github.com/chippr-robotics/fukuii}
sources:
  - https://fukuii.com
  - https://github.com/chippr-robotics/fukuii
  - https://github.com/chippr-robotics/fukuii/releases
  - {url: https://github.com/chippr-robotics/fukuii/blob/main/docs/releases/1.0.0.md, title: "Fukuii 1.0.0 release notes", date: 2026-12-28}
  - {url: https://github.com/chippr-robotics/fukuii/blob/main/docs/runbooks/stratum.md, title: Fukuii Stratum runbook}
  - https://ethereumclassic.org/blog/2025-12-08-welcome-to-the-gorgoroth-trials-fukuii-alpha-testing-campaign/
added: 2026-10-28
platforms: [linux, macos, windows]
trust:
  openSource:
    repo: https://github.com/chippr-robotics/fukuii
    license: Apache-2.0
client:
  language: Scala
  license: Apache-2.0
  syncModes: [snap, full, archive]
  wasp: release
relations:
  maintainedBy: [chippr-robotics]
seeAlso: [core-geth, geth-classic, retc, nethermind-etc-plugin, besu-etc-plugin]
---

Fukuii continues Mantis, the Scala client Input Output wrote for Ethereum Classic. [[chippr-robotics]] maintains it. It is a codebase of its own, not built on go-ethereum, Reth, Nethermind or Besu, and it runs on Java 25 or newer.

Version 1.0.0 was released on 2026-12-28. It stores the chain in a new layout, so a node that ran an earlier version has to sync again once. SNAP sync is on by default for Ethereum Classic and Mordor. The release holds the Wasp rules of [ECIP-1132](https://ecips.ethereumclassic.org/ECIPs/ecip-1132) switched off, with no activation block for either network. A node needs a later release before the fork.

JSON-RPC listens on 127.0.0.1:8546, not the 8545 that most other clients use. Miners can connect to the node over Stratum, which is off until it is turned on in the configuration. The project publishes a tarball, a zip, a Java archive, an Ubuntu package, a Windows installer and a signed container image. The [PQAI page](/pqai/#fukuii) has the commands.
