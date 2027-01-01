---
title: GASPAY opcode
summary: Draft GASPAY opcode that lets a contract claim part of the gas a transaction pays, as a micropayment to the contract, with a surcharge to the miner.
aliases: [ECIP-1042]
status: stub
number: 1042
ecipStatus: Draft
ecipType: Standards Track
ecipCategory: Core
created: 2018-03-08
url: https://ecips.ethereumclassic.org/ECIPs/ecip-1042
sources: [https://ecips.ethereumclassic.org/ECIPs/ecip-1042]
---

Igor Artamonov proposed ECIP-1042 in March 2018. `GASPAY a` (opcode `0x3d`) consumes `a` gas, up to `0x0fffff`, and sends the payment for it to the running contract instead of the miner. The opcode itself costs `a/4 + 5000` gas, paid to the miner to offset the fee the miner gives up.

The text lists the risks, among them that explorers, wallets and compilers would all need to separate the contract's share from the miner's. It was never activated and remains a Draft.
