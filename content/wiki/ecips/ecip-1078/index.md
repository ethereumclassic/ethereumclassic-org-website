---
title: Phoenix EVM and Protocol Upgrades ("Aztlán fix")
summary: Rejected 2020 patch to Aztlán that would swap EIP-2200 for EIP-1283 with EIP-1706 and add SELFBALANCE, activating with ECIP-1061 on mainnet.
aliases: [ECIP-1078]
status: draft
number: 1078
ecipStatus: Rejected
ecipType: Meta
created: 2020-01-19
url: https://ecips.ethereumclassic.org/ECIPs/ecip-1078
sources: [https://ecips.ethereumclassic.org/ECIPs/ecip-1078, https://github.com/ethereumclassic/ECIPs/issues/262, https://github.com/ethereumclassic/ECIPs/issues/284, https://github.com/ethereumclassic/ECIPs/issues/298]
seeAlso: [ecip-1061, ecip-1079, ecip-1080, ecip-1086, ecip-1088]
---

Bob Summerwill ([[bob-summerwill]]) wrote ECIP-1078 on 2020-01-19 after Wei Tang's implementation of [[ecip-1061]] found that the Aztlán text did not match what the 2019-11-27 core developers call agreed. At the hard fork block it would disable EIP-2200, enable EIP-1283 with EIP-1706 and add the SELFBALANCE opcode from [[ecip-1080]]. Proposed blocks were 976,231 on Mordor, 2,208,203 on Kotti and 10,500,839 on mainnet, the same mainnet block as Aztlán.

A core developers call on 2020-02-05 discussed it as the most likely fix. After testnet activations exposed client inconsistencies, the 2020-02-26 call chose a fresh hard fork instead, and ECIP-1078 was rejected in favour of Phoenix ([[ecip-1088]]).
