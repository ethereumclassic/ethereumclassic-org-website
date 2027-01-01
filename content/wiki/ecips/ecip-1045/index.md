---
title: Support for ETH Byzantium & Constantinople EVM and Protocol Upgrades
summary: 2018 plan to bring Byzantium and Constantinople EVM changes to ETC at block 7,100,000. Never activated, it was replaced by Atlantis and Agharta.
aliases: [ECIP-1045]
status: stub
number: 1045
ecipStatus: Superseded
ecipType: Meta
created: 2018-06-18
url: https://ecips.ethereumclassic.org/ECIPs/ecip-1045
sources: [https://ecips.ethereumclassic.org/ECIPs/ecip-1045, https://ecips.ethereumclassic.org/ECIPs/ecip-1054, https://ecips.ethereumclassic.org/ECIPs/ecip-1056]
seeAlso: [ecip-1054, ecip-1056, atlantis, agharta]
---

meowsbits wrote ECIP-1045 in June 2018 to keep the ETC virtual machine compatible with Ethereum's. It listed the Byzantium opcodes `REVERT`, `RETURNDATASIZE`, `RETURNDATACOPY` and `STATICCALL`, the new precompiles for modular exponentiation and elliptic curve pairing, the expected Constantinople opcodes `SHL`, `SHR`, `SAR`, `CREATE2` and `EXTCODEHASH`, and status codes in receipts (EIP-658). It targeted block 7,100,000 in January 2019.

The text argues that new opcodes do not break immutability because account state stays unchanged. ECIP-1045 was never activated. The same changes reached ETC through [[ecip-1054]] ([[atlantis]], 2019-09-12) and [[ecip-1056]] ([[agharta]], 2020-01-12).
