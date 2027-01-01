---
title: MESS (Modified Exponential Subjective Scoring)
summary: MESS, a Core-Geth rule from 2020 that made nodes resist deep reorgs after the August 2020 attacks. ECIP-1110 switched it off at the Spiral block in 2024.
aliases: [ECIP-1100, ECBP-1100, MESS]
status: draft
number: 1100
ecipStatus: Replaced
ecipType: Standards Track
ecipCategory: ECBP
created: 2020-09-09
url: https://ecips.ethereumclassic.org/ECIPs/ecip-1100
sources:
  - https://ecips.ethereumclassic.org/ECIPs/ecip-1100
  - https://github.com/ethereumclassic/ECIPs/issues/374
  - {url: https://ethereumclassic.org/blog/2020-10-10-mess-client-upgrade, title: MESS Client Upgrade, date: 2020-10-10}
  - https://ecips.ethereumclassic.org/ECIPs/ecip-1110
  - {url: https://ethereumclassic.org/blog/2020-09-25-core-devs-call-51-attack-solutions, title: "Core Devs Call: 51% Attack Solutions", date: 2020-09-25}
seeAlso: [mess-on, mess-off, ecip-1110, spiral, meowsbits, attack-2020-08-a, core-geth]
---

meowsbits proposed MESS on 2020-09-09, after the 51% attacks of August 2020. It rests on one principle, quoted in the ECIP.

> Small reorgs are normal and healthy; large reorgs are suspicious.

A node running MESS compares a proposed chain segment with its own by total difficulty and by the time since their common ancestor. The longer the competing segment has been hidden, the more extra difficulty it needs before the node switches to it. Reorgs under about ten minutes are unaffected. It is a modified form of Vitalik Buterin's Exponential Subjective Scoring and leaves consensus rules unchanged, so it is filed as an ECBP and needed no hard fork.

MESS was demonstrated on a test network called messnet and then on Mordor. [[core-geth]] turned it on for mainnet at block 11,380,000, reached on 2020-10-11 ([[mess-on]]). Core-Geth was the only client to implement it. [[ecip-1110]] deactivated MESS at block 19,250,000, the [[spiral]] fork, in February 2024, and ECIP-1100's status changed to Replaced.
