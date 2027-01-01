---
title: ECIP1061/ECIP1078/ECIP1086 on Mordor Testnet (with rollback)
summary: Withdrawn 2020 plan to roll Mordor back and activate Aztlán and the Phoenix fix together, while leaving Kotti on the ECIP-1086 patch.
aliases: [ECIP-1087]
status: stub
number: 1087
ecipStatus: Withdrawn
ecipType: Standards Track
ecipCategory: Core
created: 2020-02-20
url: https://ecips.ethereumclassic.org/ECIPs/ecip-1087
sources: [https://ecips.ethereumclassic.org/ECIPs/ecip-1087, https://github.com/ethereumclassic/ECIPs/issues/298]
seeAlso: [ecip-1061, ecip-1078, ecip-1086]
---

Mr. Meows D. Bits wrote ECIP-1087 on 2020-02-20 to deal with the incorrect EIP-2200 implementations already live on the testnets. It treats [[kotti]], a proof-of-authority network, as a service for developers and leaves it on [[ecip-1086]]. It treats [[mordor]], a proof-of-work network, as a rehearsal for mainnet, so it would move [[ecip-1078]] to block 778,507 to match [[ecip-1061]] and reset the chain to block 775,000. The proposal was withdrawn when Phoenix ([[ecip-1088]]) was written from scratch.
