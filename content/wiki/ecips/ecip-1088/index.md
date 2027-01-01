---
title: Phoenix EVM and Protocol Upgrades
summary: The Phoenix hard fork, which brought the full Istanbul EVM changes to ETC at block 10,500,839 in 2020.
aliases: [ECIP-1088]
status: stub
number: 1088
ecipStatus: Final
ecipType: Meta
created: 2020-02-24
url: https://ecips.ethereumclassic.org/ECIPs/ecip-1088
sources: [https://ecips.ethereumclassic.org/ECIPs/ecip-1088, https://github.com/ethereumclassic/ECIPs/issues/262, https://github.com/ethereumclassic/ECIPs/issues/298]
seeAlso: [phoenix, ecip-1061, ecip-1078, ecip-1086]
---

ECIP-1088 was written by the ECIP editor known as q9f on 2020-02-24, two days before a core developers call whose agenda proposed a clean fork in place of the Aztlán fixes ([[ecip-1078]], [[ecip-1086]]). It enables EIP-152, EIP-1108, EIP-1344, EIP-1884, EIP-2028 and EIP-2200, the same set as Ethereum's Istanbul. Activation blocks were 999,983 on [[mordor]], 2,200,013 on [[kotti]] and 10,500,839 on mainnet, the same mainnet block as Aztlán ([[ecip-1061]]).

Core-Geth and Hyperledger Besu implemented it. The ECIP also ended community support for the Geth Classic client and the [[morden|Morden]] testnet. See the fork page [[phoenix]].
