---
title: Die Hard
summary: The 2017-01-13 ETC upgrade at block 3,000,000. It froze the difficulty bomb, repriced EXP and added EIP-155 replay protection with chain ID 61.
status: draft
chain: etc
block: 3000000
date: 2017-01-13
ecips: [ecip-1010]
symbol: composite
caption: Pauses the bomb and adds chain ID 61.
sources:
  - https://ecips.ethereumclassic.org/ECIPs/ecip-1010
  - {url: https://eips.ethereum.org/EIPS/eip-155, title: EIP-155}
  - {url: https://eips.ethereum.org/EIPS/eip-160, title: EIP-160}
  - {url: https://bitcoinmagazine.com/articles/ethereum-classic-hard-forks-diffuses-difficulty-bomb-1484350622/, title: Ethereum Classic Hard Forks; Diffuses Difficulty Bomb, date: 2017-01-13}
  - {url: https://etc.blockscout.com/block/3000000, title: "ETC block 3,000,000, mined 2017-01-13 19:31 UTC", date: 2017-01-13}
seeAlso: [gas-reprice, defuse-difficulty-bomb]
---

Die Hard activated at block 3,000,000 on 2017-01-13 and bundled three changes.

The first is [[ecip-1010]] by Igor Artamonov, which paused the difficulty bomb. From block 3,000,000 to 5,000,000 the bomb's exponent stayed fixed at 28, and from 5,000,000 it was set to resume growing 20 steps (2,000,000 blocks) behind its original schedule. The aim was to buy time for later decisions on monetary policy and consensus. The bomb was removed for good in [[defuse-difficulty-bomb]].

The second is EIP-155, which puts a chain ID into signed transactions so they cannot be replayed on another chain. Ethereum Classic uses chain ID 61. The third is EIP-160, which raised the gas cost of the `EXP` opcode.

The announcement: [ETC Weekly Newsletter : Die Hard Fork Update Successful!](/blog/2017-01-17-die-hard-fork-upgrade/).
