---
title: Block Reward Drops to 4 ETC
summary: At block 5,000,001 on 2017-12-11 the first ECIP-1017 era ends and the ETC block reward falls by 20%, from 5 to 4 ETC.
aliases: [Era 2]
status: draft
kind: milestone
chain: etc
date: 2017-12-11
time: 17:24
block: 5000001
caption: The first 20% cut, from 5 to 4 ETC.
sources:
  - {url: https://ecips.ethereumclassic.org/ECIPs/ecip-1017, title: "ECIP-1017: Monetary Policy and Final Modification to the Ethereum Classic Emission Schedule"}
  - {url: https://etc.blockscout.com/block/5000001, title: Block 5000001 on Blockscout}
  - {url: https://ethereumclassic.org/blog/2017-12-11-gotham-hard-fork-upgrade-5m20-era2, title: Gotham Hard Fork Upgrade - 5M20 Era2, date: 2017-12-11}
  - {url: https://etccooperative.org/The-History-of-ETC-Cooperative.pdf, title: History of the Ethereum Classic Cooperative, date: 2019-11-01}
seeAlso: [gotham, ecip-1017, era-3, ecip-1017-proposed, monetary-policy-statement]
---

[[ecip-1017]] puts the first 5,000,000 blocks in Era 1, at 5 ETC a block, and starts Era 2 at block 5,000,001 with a static reward of 4 ETC ([ECIP-1017](https://ecips.ethereumclassic.org/ECIPs/ecip-1017)). The [[gotham]] hard fork that brought in the policy went live at block 5,000,000 ([ETC Cooperative](https://etccooperative.org/The-History-of-ETC-Cooperative.pdf), [ethereumclassic.org](https://ethereumclassic.org/blog/2017-12-11-gotham-hard-fork-upgrade-5m20-era2)). Block 5,000,001 was mined at 17:24 UTC on 2017-12-11 and paid a miner reward of 4 ETC ([Blockscout](https://etc.blockscout.com/block/5000001)).

This first era change also made the two uncle rewards equal, the only change in the schedule that is more than a 20% cut. A miner who included an uncle kept getting 1/32 of the block reward per uncle, now 0.125 ETC. The miner of the uncle itself had been paid up to 7/8 of the block reward, 4.375 ETC, and from Era 2 got the same 1/32 as the including miner ([ethereumclassic.org](https://ethereumclassic.org/blog/2017-12-11-gotham-hard-fork-upgrade-5m20-era2)). Every later era cuts all rewards by another 20%, the next at [[era-3]].
