---
title: Gotham
summary: At block 5,000,000 on 2017-12-11 the ECIP-1017 policy began. Rewards drop 20% every five million blocks, capping supply at about 210.7 million ETC.
status: draft
chain: etc
block: 5000000
date: 2017-12-11
ecips: [ecip-1017, ecip-1039]
symbol: custom
caption: 5M20, a 20% reward cut every 5M blocks.
sources:
  - https://ecips.ethereumclassic.org/ECIPs/ecip-1017
  - {url: https://ecips.ethereumclassic.org/ECIPs/ecip-1039, title: ECIP-1039}
  - {url: https://etc.blockscout.com/block/5000000, title: "ETC block 5,000,000, mined 2017-12-11 17:24 UTC", date: 2017-12-11}
seeAlso: [sound-money]
---

Gotham started the monetary policy in [[ecip-1017]], written by Matthew Mazur and known as 5M20. Before it, the block reward was 5 ETC per block with no end date. The policy splits the chain into eras of 5,000,000 blocks and cuts all rewards by 20% at the start of each era.

Era 2 began at block 5,000,001, the block after this fork on 2017-12-11. The block reward fell from 5 to 4 ETC. Uncle rewards changed too. The miner of an included uncle had received up to 4.375 ETC, and from Era 2 that miner gets the same as the including miner, 1/32 of the block reward per uncle.

ECIP-1017 puts total supply at no more than 210.7 million ETC even with two uncles in every block. [[ecip-1039]] specifies how the reward calculation rounds.

The announcement: [Gotham Hard Fork Upgrade - 5M20 Era2](/blog/2017-12-11-gotham-hard-fork-upgrade-5m20-era2/).
