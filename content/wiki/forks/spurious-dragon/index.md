---
title: Spurious Dragon
summary: Ethereum's November 2016 upgrade with replay protection and empty-account cleanup. ETC took its EIPs in two steps, Die Hard in 2017 and Atlantis in 2019.
status: stub
chain: eth
block: 2675000
date: 2016-11-22
caption: Replay protection with chain IDs, and empty accounts cleared.
sources:
  - {url: https://eips.ethereum.org/EIPS/eip-607, title: "EIP-607: Hardfork Meta Spurious Dragon"}
  - {url: https://ethereum.org/history#spurious-dragon, title: "ethereum.org history, Spurious Dragon"}
  - {url: https://eips.ethereum.org/EIPS/eip-170, title: "EIP-170: Contract code size limit"}
  - {url: https://ethereumclassic.org/knowledge/forks/, title: Ethereum Classic network upgrades}
  - {url: https://ecips.ethereumclassic.org/ECIPs/ecip-1054, title: "ECIP-1054: Atlantis EVM and Protocol Upgrades"}
seeAlso: [die-hard, atlantis, ecip-1054]
---

Spurious Dragon activated on Ethereum at block 2,675,000 on 2016-11-22, after the [[dao-fork]] split. It included EIP-155 (replay protection through a chain ID), EIP-160 (a higher gas cost for EXP), EIP-161 (removal of empty accounts from the state trie) and EIP-170 (a 24,576-byte limit on contract code).

ETC added replay protection, with chain ID 61, and the EXP repricing in [[die-hard]] at block 3,000,000 on 2017-01-13. EIP-161 and EIP-170 came with [[atlantis]] at block 8,772,000 on 2019-09-12, per [[ecip-1054]].
