---
title: "TABS: An Experiment with a 2-Dimensional Consensus Scoring Protocol"
summary: A draft that adds a second chain-selection score, built from the balances of transaction senders, so private attack chains need capital as well as hashrate.
aliases: [ECIP-1108]
status: draft
number: 1108
ecipStatus: Draft
ecipType: Informational
ecipCategory: Core
created: 2022-06-02
url: https://ecips.ethereumclassic.org/ECIPs/ecip-1108
sources:
  - {url: https://ecips.ethereumclassic.org/ECIPs/ecip-1108, title: "ECIP-1108: TABS, an Experiment with a 2-Dimensional Consensus Scoring Protocol"}
  - {url: https://github.com/ethereumclassic/ECIPs/issues/488, title: ECIP-1108 discussion}
seeAlso: [ecip-1100, proof-of-work]
---

[[meowsbits]] proposed TABS (Total Active Balance Synthesis) on 2022-06-02. Each block gets a Total Active Balance, the sum of the parent-state balances of every unique transaction sender in it. TABS is a smoothed value each block derives from that figure and its parent's TABS, the way difficulty and gas limit are adjusted.

Chain selection would weigh total difficulty together with TABS. An attacker mining a private chain would then also need to control balances comparable to the public chain's, which the author argues raises the cost of double-spend attacks and improves finality under normal conditions.

The ECIP states that it needs a hard fork. It lists known weaknesses, among them "TABS poisoning" through high-gas, low-balance transactions, and attackers who hold large amounts of capital. It was never scheduled for a fork and remains a Draft. Discussion is in [ECIPs issue 488](https://github.com/ethereumclassic/ECIPs/issues/488).
