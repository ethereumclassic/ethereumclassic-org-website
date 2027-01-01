---
title: Besu Drops Ethereum Classic
summary: Besu 26.2.0, released on 2026-03-05, removed Ethereum Classic and Mordor support, after 25.12.0 had deprecated it alongside proof of work on 2025-12-12.
status: draft
kind: development
chain: etc
date: 2026-03-05
time: 03:39
caption: Besu 26.2.0 removes Classic and Mordor support.
sources:
  - {url: https://github.com/besu-eth/besu/releases/tag/26.2.0, title: "26.2.0", date: 2026-03-05}
  - {url: https://github.com/besu-eth/besu/pull/9671, title: remove classic and mordor network support, date: 2026-01-22}
  - {url: https://github.com/besu-eth/besu/releases/tag/25.12.0, title: "25.12.0", date: 2025-12-12}
  - {url: https://github.com/besu-eth/besu/issues/9460, title: Remove Ethereum Classic Network Support, date: 2025-11-18}
  - {url: https://www.lfdecentralizedtrust.org/blog/sunsetting-tessera-and-simplifying-hyperledger-besu, title: Sunsetting Tessera and Simplifying Besu, date: 2024-09-24}
  - {url: https://github.com/besu-etc/besu-etc-plugin/releases/tag/26.6.1-etc, title: "26.6.1-etc", date: 2026-07-03}
seeAlso: [besu-adds-etc, besu-etc-plugin, core-geth, geth-classic-release]
---

Besu's maintainers announced on 2024-09-24 that proof of work consensus was "targeted for streamlining and deprecation" and recommended a plugin for anyone who wanted to keep it, while "not committing to creating these plug-ins" ([LF Decentralized Trust](https://www.lfdecentralizedtrust.org/blog/sunsetting-tessera-and-simplifying-hyperledger-besu)). On 2025-11-18 an issue set out the removal of ETC mainnet (network ID 61) and Mordor (network ID 7), assuming "No users rely on Besu for Ethereum Classic networks" ([issue 9460](https://github.com/besu-eth/besu/issues/9460)). Release 25.12.0 of 2025-12-12 marked Classic and Mordor support as deprecated ([25.12.0](https://github.com/besu-eth/besu/releases/tag/25.12.0)).

The removal was merged on 2026-02-09 in pull request 9671 ([PR 9671](https://github.com/besu-eth/besu/pull/9671)). Besu 26.2.0 shipped it on 2026-03-05, listing under breaking changes that "ETC Classic support in Besu is removed. This includes all ETC related hardforks including Mordor and Spiral" ([26.2.0](https://github.com/besu-eth/besu/releases/tag/26.2.0)). Besu had carried ETC since 2019 ([[besu-adds-etc]]).

ETC support for Besu continued in [[besu-etc-plugin]], a plugin whose first stable release, 26.6.1-etc, came out on 2026-07-03, built on Besu 26.6.1 ([besu-etc-plugin](https://github.com/besu-etc/besu-etc-plugin/releases/tag/26.6.1-etc)).
