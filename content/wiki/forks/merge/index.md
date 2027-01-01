---
title: The Merge
summary: Ethereum's 2022 switch from proof of work to proof of stake at block 15,537,394. ETC stayed on proof of work.
status: stub
chain: eth
block: 15537394
date: 2022-09-15
caption: Ethereum moves to proof of stake. ETC does not.
sources:
  - {url: https://ethereum.org/history#paris, title: "ethereum.org history, Paris (The Merge)"}
  - {url: https://eips.ethereum.org/EIPS/eip-3675, title: "EIP-3675: Upgrade consensus to Proof-of-Stake"}
  - {url: https://eips.ethereum.org/EIPS/eip-4399, title: "EIP-4399: Supplant DIFFICULTY opcode with PREVRANDAO"}
  - {url: https://ecips.ethereumclassic.org/ECIPs/ecip-1109, title: "ECIP-1109: Spiral EVM and Protocol Upgrades"}
seeAlso: [merge-hashrate, proof-of-work, spiral]
---

The Merge, the Paris upgrade, took effect at block 15,537,394 on 2022-09-15. From then on, Ethereum blocks came from proof-of-stake validators. EIP-3675 ended proof of work on Ethereum and EIP-4399 replaced the DIFFICULTY opcode with PREVRANDAO.

ETC kept [[proof-of-work]]. When ETC later took Ethereum's Shanghai changes in [[spiral]], [[ecip-1109]] left out EIP-4399, so opcode 0x44 still returns block difficulty on ETC. For what happened to ETC mining at the time, see [[merge-hashrate]].
