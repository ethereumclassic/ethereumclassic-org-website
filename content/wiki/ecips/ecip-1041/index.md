---
title: Remove Difficulty Bomb
summary: Removed the difficulty bomb from ETC mainnet at block 5,900,000, activated in the Defuse Difficulty Bomb upgrade on 2018-05-29.
aliases: [ECIP-1041]
status: stub
number: 1041
ecipStatus: Final
ecipType: Standards Track
ecipCategory: Core
created: 2018-01-10
url: https://ecips.ethereumclassic.org/ECIPs/ecip-1041
sources: [https://ecips.ethereumclassic.org/ECIPs/ecip-1041, https://ecips.ethereumclassic.org/ECIPs/ecip-1010, https://eips.ethereum.org/EIPS/eip-2]
seeAlso: [ecip-1010, defuse-difficulty-bomb]
---

Igor Artamonov of ETCDEV wrote ECIP-1041 in January 2018. The difficulty bomb came from Ethereum's Homestead rules ([EIP-2](https://eips.ethereum.org/EIPS/eip-2)) and doubled the extra difficulty every 100,000 blocks. [[ecip-1010]] had paused it from block 3,000,000 to 5,000,000, and the text estimated that mining ETC would stop paying around block 6,500,000.

Since ETC had no plan to move to proof of stake, the proposal sets the extra difficulty to zero from block 5,900,000, chosen between the earliest safe block (5,700,000) and the latest (6,100,000). It went live in the [[defuse-difficulty-bomb]] upgrade on 2018-05-29 and is Final.
