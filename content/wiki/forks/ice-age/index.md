---
title: Ice Age
summary: The difficulty bomb that came with Frontier thawing in 2015. ETC paused it in Die Hard in 2017 and removed it at block 5,900,000 in 2018.
status: draft
chain: etc
block: 200000
date: 2015-09-07
symbol: lucide/snowflake
caption: A difficulty bomb starts to tick. ETC later removes it.
sources:
  - {url: https://ethereum.org/history#frontier-thawing, title: "ethereum.org history, Frontier thawing"}
  - https://blog.ethereum.org/2015/08/04/the-thawing-frontier/
  - {url: https://etc.blockscout.com/block/200000, title: ETC block 200000 on Blockscout}
  - {url: https://ecips.ethereumclassic.org/ECIPs/ecip-1010, title: "ECIP-1010: Delay Difficulty Bomb Explosion"}
  - {url: https://ecips.ethereumclassic.org/ECIPs/ecip-1041, title: "ECIP-1041: Remove Difficulty Bomb"}
  - {url: https://eips.ethereum.org/EIPS/eip-2384, title: "EIP-2384: Muir Glacier Difficulty Bomb Delay"}
seeAlso: [die-hard, defuse-difficulty-bomb, muir-glacier, ecip-1010, ecip-1041]
---

Block 200,000, mined 2015-09-07 21:33 UTC, was the Frontier thawing upgrade. It lifted the 5,000 gas limit per block and set the default gas price to 51 gwei, which made ordinary transfers possible, since each needs 21,000 gas. ethereum.org dates the difficulty bomb to this upgrade. The bomb adds a term to block difficulty that doubles every 100,000 blocks, so blocks slow down over time unless a hard fork resets it. Ethereum's own EIPs call it the "ice age".

ETC paused the bomb's growth from block 3,000,000 in [[die-hard]] on 2017-01-13, following [[ecip-1010]]. It removed the bomb at block 5,900,000 on 2018-05-29 in [[defuse-difficulty-bomb]], following [[ecip-1041]]. Ethereum kept delaying its bomb in later forks such as [[muir-glacier]] until the [[merge]] ended proof of work there.
