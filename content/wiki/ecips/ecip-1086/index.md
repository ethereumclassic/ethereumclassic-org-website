---
title: SLOAD Gas Patch for the Classic Testnets
summary: Rejected 2020 testnet patch to keep SLOAD at 200 gas on Mordor and Kotti after clients split over EIP-2200 under Aztlán.
aliases: [ECIP-1086]
status: stub
number: 1086
ecipStatus: Rejected
ecipType: Standards Track
ecipCategory: Core
created: 2020-02-18
url: https://ecips.ethereumclassic.org/ECIPs/ecip-1086
sources: [https://ecips.ethereumclassic.org/ECIPs/ecip-1086, https://github.com/ethereumclassic/ECIPs/issues/262, https://github.com/ethereumclassic/ECIPs/issues/298]
seeAlso: [ecip-1061, ecip-1078, ecip-1087, ecip-1088]
---

[[talha-cross]] (@soc1c) wrote ECIP-1086 on 2020-02-18. Aztlán ([[ecip-1061]]) enabled EIP-2200 without EIP-1884, and both raise `SLOAD` from 200 to 800 gas. Hyperledger Besu applied the increase, while Multi-Geth and Parity Ethereum only applied it through EIP-1884, which split [[mordor]] between clients. The patch would have fixed `SLOAD` at 200 on the testnets to avoid a rollback, and was never meant for mainnet.

The 2020-02-26 core developers call favoured a clean new hard fork, and the patch was rejected. Phoenix ([[ecip-1088]]) followed.
