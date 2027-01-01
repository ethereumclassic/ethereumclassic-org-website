---
title: Delay Difficulty Bomb Explosion
summary: Paused the difficulty bomb between blocks 3,000,000 and 5,000,000. Activated in the Die Hard fork on 2017-01-13 and later replaced by full removal.
aliases: [ECIP-1010]
status: draft
number: 1010
ecipStatus: Final
ecipType: Standards Track
ecipCategory: Core
created: 2016-09-13
url: https://ecips.ethereumclassic.org/ECIPs/ecip-1010
sources:
  - {url: https://ecips.ethereumclassic.org/ECIPs/ecip-1010, title: ECIP-1010 Delay Difficulty Bomb Explosion}
  - {url: https://ethereumclassic.org/blog/2017-01-17-die-hard-fork-upgrade, title: "ETC Weekly Newsletter, Die Hard Fork Update Successful", date: 2017-01-17}
  - {url: https://ecips.ethereumclassic.org/ECIPs/ecip-1041, title: ECIP-1041 Remove Difficulty Bomb}
seeAlso: [die-hard, ecip-1036, ecip-1041, defuse-difficulty-bomb, igor-artamonov]
---

Written by [[igor-artamonov]] and created on 2016-09-13, ECIP-1010 froze the exponential term of the difficulty formula at its block 3,000,000 value (2^28) until block 5,000,000. After that the bomb would resume growing, shifted back by 20 steps of 100,000 blocks. The stated aim was to give developers about a year to settle monetary policy, replay protection and other changes before removing the bomb as the last step.

The change went live in the [[die-hard]] fork at block 3,000,000 on 2017-01-13, together with EIP-155 replay protection and the EIP-160 EXP reprice. The bomb was removed for good at block 5,900,000 by [[ecip-1041]] in the [[defuse-difficulty-bomb]] fork.
