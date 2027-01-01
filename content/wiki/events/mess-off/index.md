---
title: MESS Switches Off
summary: ECIP-1110 turns the reorg penalty off at the Spiral block, on the reasoning that ETC now holds about 85% of the hashrate that could mine it.
aliases: [MESS Off]
status: draft
kind: development
chain: etc
date: 2024-02-05
time: 01:37
block: 19250000
sources:
  - {url: https://ecips.ethereumclassic.org/ECIPs/ecip-1110, title: "ECIP-1110: Deactivate MESS"}
  - {url: https://ecips.ethereumclassic.org/ECIPs/ecip-1109, title: "ECIP-1109: Spiral EVM and Protocol Upgrades"}
  - {url: https://etc.blockscout.com/block/19250000, title: Block 19250000 on Blockscout}
  - {url: https://ethereumclassic.org/blog/2024-01-16-announcement-upgrade-your-nodes-for-the-ethereum-classic-spiral-upgrade-on-block-19250000, title: Upgrade Your Nodes for the Ethereum Classic Spiral Upgrade on Block 19250000}
seeAlso: [ecip-1100, ecip-1110, mess-on, spiral, ecip-1109]
---

[[ecip-1110]] switched off MESS ([[ecip-1100]]) in Core-Geth at block 19,250,000, the [[spiral]] activation block, mined at 01:37 UTC on 2024-02-05 ([Blockscout](https://etc.blockscout.com/block/19250000)). Core-Geth v1.12.17 carried the change. On the Mordor testnet it took effect at block 10,400,000.

The ECIP argues that MESS was a stopgap against Ethereum's much larger proof of work hashrate, a threat that ended when Ethereum moved to proof of stake in 2022. It estimates ETC now holds "around 85% of the apparent hashrate supply" and says the costs of keeping MESS, including exposure to bifurcation attacks and extra work merging upstream code, "now outweigh the risks it was designed to mitigate" ([ECIP-1110](https://ecips.ethereumclassic.org/ECIPs/ecip-1110)).
