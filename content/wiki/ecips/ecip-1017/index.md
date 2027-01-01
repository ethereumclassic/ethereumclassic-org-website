---
title: Monetary Policy and Final Modification to the Ethereum Classic Emission Schedule
summary: ETC's monetary policy, known as 5M20. Block rewards drop 20% every 5,000,000 blocks, capping supply near 210.7 million ETC. Active since block 5,000,000.
aliases: [ECIP-1017]
status: draft
number: 1017
ecipStatus: Final
ecipType: Standards Track
ecipCategory: Core
created: 2016-11-20
url: https://ecips.ethereumclassic.org/ECIPs/ecip-1017
sources:
  - {url: https://ecips.ethereumclassic.org/ECIPs/ecip-1017, title: ECIP-1017 Monetary Policy and Final Modification to the Ethereum Classic Emission Schedule}
  - {url: https://ecips.ethereumclassic.org/ECIPs/ecip-1039, title: ECIP-1039 Monetary policy rounding specification}
  - {url: https://ethereumclassic.org/blog/2017-12-11-gotham-hard-fork-upgrade-5m20-era2, title: "Gotham Hard Fork Upgrade, 5M20 Era2", date: 2017-12-11}
seeAlso: [gotham, ecip-1039, ecip-1018, ecip-1019, sound-money, matthew-mazur]
---

Written by [[matthew-mazur]] and created on 2016-11-20, ECIP-1017 split the chain into eras of 5,000,000 blocks. Era 1 kept the 5 ETC base block reward. Each later era cuts all rewards by 20%, so Era 2 paid 4 ETC. From Era 2 on, the reward to a miner whose uncle block is included equals the reward for including it, 1/32 of the block reward, up to two uncles per block.

The text estimates that total supply will not exceed 210.7 million ETC, and will be no lower than 198.5 million ETC if the uncle rate stays near its Era 1 level. The policy activated in the [[gotham]] fork at block 5,000,000 on 2017-12-11, together with [[ecip-1039]], which fixed the rounding rules. The competing epoch decay drafts [[ecip-1018]] and [[ecip-1019]] were not adopted.
