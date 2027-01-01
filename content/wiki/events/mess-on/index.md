---
title: MESS Switches On
summary: Core-Geth nodes on ETC mainnet start applying MESS (ECBP-1100) at block 11,380,000, a client rule that resists deep reorgs after the August 2020 attacks.
status: draft
kind: milestone
chain: etc
date: 2020-10-11
time: 06:42
block: 11380000
caption: Clients resist deep reorgs after 2020.
sources:
  - {url: https://ecips.ethereumclassic.org/ECIPs/ecip-1100, title: "ECIP-1100: MESS (Modified Exponential Subjective Scoring)"}
  - {url: https://etc.blockscout.com/block/11380000, title: ETC block 11380000 on Blockscout}
  - {url: https://ecips.ethereumclassic.org/ECIPs/ecip-1110, title: "ECIP-1110: Deactivate MESS"}
seeAlso: [ecip-1100, ecip-1110, core-geth, attack-2020-08-a, attack-2020-08-b, attack-2020-08-c, spiral, core-devs-choose-mess]
---

MESS (Modified Exponential Subjective Scoring) is specified in [[ecip-1100]], created 2020-09-09. It is a client-side rule, not a hard fork. A node asks a competing chain segment for more total difficulty than its own, by a ratio that grows with the time since the common ancestor, from about 1 for short mini-forks up to 31 times for segments around seven hours old. Rejected blocks are kept as a sidechain, so a heavier chain can still win later.

[[core-geth]] switched it on at block 11,380,000, mined 2020-10-11 06:42 UTC, after testing on Mordor from block 2,380,000. The rule followed the three 51% attacks of August 2020 ([[attack-2020-08-a]], [[attack-2020-08-b]], [[attack-2020-08-c]]).

[[ecip-1110]] turned MESS off by default at block 19,250,000, the same block as the [[spiral]] upgrade in 2024.
