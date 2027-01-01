---
title: Byzantium
summary: Ethereum's 2017 upgrade adding REVERT, STATICCALL and zk precompiles. ETC adopted its EVM changes in Atlantis in 2019, without the bomb delay or reward cut.
status: stub
chain: eth
block: 4370000
date: 2017-10-16
caption: REVERT, STATICCALL and precompiles for zk-SNARKs.
sources:
  - https://eips.ethereum.org/EIPS/eip-609
  - {url: https://ethereum.org/history#byzantium, title: "ethereum.org history, Byzantium"}
  - {url: https://ecips.ethereumclassic.org/ECIPs/ecip-1054, title: "ECIP-1054: Atlantis"}
seeAlso: [atlantis]
---

Byzantium activated on Ethereum at block 4,370,000 on 2017-10-16. It added the `REVERT`, `RETURNDATASIZE`, `RETURNDATACOPY` and `STATICCALL` opcodes, precompiles for `alt_bn128` curve operations and modular exponentiation, status codes in receipts and a difficulty formula that counts uncles. EIP-649 delayed the difficulty bomb and cut the block reward from 5 to 3 ETH.

Ethereum Classic adopted the EVM and receipt changes, plus EIP-100, in [[atlantis]] at block 8,772,000 on 2019-09-12 ([[ecip-1054]]). EIP-649 was not part of it. ETC had already removed its bomb in [[defuse-difficulty-bomb]] and sets rewards under [[ecip-1017]].
