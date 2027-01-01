---
title: Bootnode Attack Forces an Emergency Core-Geth Patch
summary: On 2026-03-18 Core-Geth v1.12.21 (Aegis) shipped as an emergency patch against an attack that made ETC bootnodes crash-loop through malformed ECIES handshakes.
aliases: [Aegis, Core-Geth v1.12.21]
status: draft
kind: incident
chain: etc
date: 2026-03-18
time: 23:26
caption: Core-Geth v1.12.21 patches a crash-loop attack on bootnodes.
sources:
  - {url: https://github.com/etclabscore/core-geth/releases/tag/v1.12.21, title: Aegis (v1.12.21), date: 2026-03-18}
  - {url: https://ethereumclassic.com/build/clients/core-geth-security-audit, title: Core-Geth v1.12 Security Audits and the v1.13 Upgrade, date: 2026-03-01}
  - {url: https://github.com/etclabscore/core-geth/releases/tag/v1.12.20, title: Prophasis (v1.12.20), date: 2024-06-10}
  - {url: https://github.com/advisories/GHSA-mr7q-c9w9-wh4h, title: go-ethereum is vulnerable to DoS via malicious p2p message affecting a vulnerable node, date: 2026-01-13}
  - {url: https://github.com/advisories/GHSA-m6j8-rg6r-7mv8, title: Go Ethereum Improperly Validates the ECIES Public Key in RLPx Handshake, date: 2026-02-18}
seeAlso: [core-geth, core-geth-launch, coop-funds-core-geth, geth-classic-release]
---

[[core-geth]] v1.12.21, named Aegis, was published on 2026-03-18 at 23:26 UTC as "an emergency patch addressing an active attack against Ethereum Classic bootnodes". Malicious P2P traffic exploited missing input validation in the ECIES handshake path, "causing nodes to crash-loop on restart". The release cherry-picked three upstream go-ethereum fixes, a corrected minimum ciphertext length, a check that the remote public key lies on the expected curve, and a 2 KB cap on RLPx handshake messages. It carried no consensus changes ([Aegis](https://github.com/etclabscore/core-geth/releases/tag/v1.12.21)).

The previous release, v1.12.20, dated from 2024-06-10 ([Prophasis](https://github.com/etclabscore/core-geth/releases/tag/v1.12.20)). go-ethereum had published advisories for the crash (CVE-2026-22862) on 2026-01-13 and for the invalid-curve flaw (CVE-2026-26315) on 2026-02-18 ([GHSA-mr7q-c9w9-wh4h](https://github.com/advisories/GHSA-mr7q-c9w9-wh4h), [GHSA-m6j8-rg6r-7mv8](https://github.com/advisories/GHSA-m6j8-rg6r-7mv8)).

The ethereumclassic.com security audit page says the line "had gone 21 months without security maintenance", that the etclabscore maintainers cut v1.12.21 about five hours after the attack was reported from fixes ETC core developers had disclosed privately, and that it left four known CVEs open. v1.12.22 followed on 2026-03-28 and v1.13.0 from ethereumclassic/core-geth on 2026-09-14 ([Core-Geth security audits](https://ethereumclassic.com/build/clients/core-geth-security-audit)).
