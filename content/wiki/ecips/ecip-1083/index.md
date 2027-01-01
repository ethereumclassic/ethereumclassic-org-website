---
title: Remove Contract Size Limit
summary: Draft proposal to lift the 24 KB contract size limit that Atlantis brought to ETC with EIP-170, pricing code size by gas instead.
aliases: [ECIP-1083]
status: stub
number: 1083
ecipStatus: Draft
ecipType: Standards Track
ecipCategory: Core
created: 2019-12-20
url: https://ecips.ethereumclassic.org/ECIPs/ecip-1083
sources: [https://ecips.ethereumclassic.org/ECIPs/ecip-1083, https://github.com/ethereum/EIPs/issues/1662, https://eips.ethereum.org/EIPS/eip-170]
seeAlso: [ecip-1054]
---

[[zachary-belford]] and Mudit Gupta opened ECIP-1083 on 2019-12-20, after the topic came up on an Atlantis ([[ecip-1054]]) developer call. It mirrors Ethereum issue 1662 and argues that the limit pushes developers toward delegate calls, which make code harder to read and verify. The suggested fix charges variable gas for loading large code. The ECIP has no implementation and remains a Draft.
