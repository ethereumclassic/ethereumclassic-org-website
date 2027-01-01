---
title: London
summary: Ethereum's 2021 upgrade with the EIP-1559 fee market. ETC took two of its EIPs in Mystique and left out EIP-1559 and BASEFEE.
status: draft
chain: eth
block: 12965000
date: 2021-08-05
caption: EIP-1559 burns the base fee.
sources:
  - {url: https://ethereum.org/history#london, title: "ethereum.org history, London"}
  - {url: https://ecips.ethereumclassic.org/ECIPs/ecip-1104, title: "ECIP-1104: Mystique EVM and Protocol Upgrades"}
  - {url: https://ecips.ethereumclassic.org/ECIPs/ecip-1111, title: "ECIP-1111: Base Fee Market and Redirection"}
seeAlso: [mystique, ecip-1104, olympia]
---

London activated on Ethereum at block 12,965,000 on 2021-08-05 with EIP-1559 (base fee market with the base fee burned), EIP-3198 (BASEFEE opcode), EIP-3529 (smaller gas refunds), EIP-3541 (reject new code starting with 0xEF) and EIP-3554 (difficulty bomb delay).

ETC adopted EIP-3529 and EIP-3541 in [[mystique]] at block 14,525,000 on 2022-02-12. [[ecip-1104]] excludes EIP-1559 on the grounds that it conflicts with the [[ecip-1017]] monetary policy, EIP-3198 because it depends on EIP-1559, and EIP-3554 because ETC had already removed its difficulty bomb. A variant of EIP-1559 that sends the base fee to a treasury is proposed for ETC in draft [[ecip-1111]], part of [[olympia]].
