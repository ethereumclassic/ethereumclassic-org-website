---
title: Fork identifier (forkid) protocol fork list specification
summary: First list of ETC fork blocks for EIP-2124 fork identifiers, leaving out the DAO fork and ECIP-1017 era blocks. Superseded by ECIP-1091.
aliases: [ECIP-1082]
status: stub
number: 1082
ecipStatus: Superseded
ecipType: Standards Track
ecipCategory: Networking
created: 2019-12-18
url: https://ecips.ethereumclassic.org/ECIPs/ecip-1082
sources: [https://ecips.ethereumclassic.org/ECIPs/ecip-1082, https://github.com/ethereumclassic/ECIPs/issues/294, https://ecips.ethereumclassic.org/ECIPs/ecip-1091, https://eips.ethereum.org/EIPS/eip-2124]
seeAlso: [ecip-1017, ecip-1091]
---

Mr. Meows D. Bits wrote ECIP-1082 on 2019-12-18 so that ETC clients adopting `eth/64` would compute the same fork identifier and find each other as peers. It excludes the DAO fork blocks and the block reward reductions from [[ecip-1017]], since both follow from rules already in place rather than from new forks. It lists mainnet forks at 1150000, 2500000, 3000000, 5000000, 5900000, 8772000, 9573000 and 10500839, with precomputed fork hashes for mainnet, Kotti and Mordor.

A revised list followed in [[ecip-1091]], which superseded this one.
