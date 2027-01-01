---
title: If GPU-friendly Ethash is Removed then Change the ETC Proof of Work Algorithm to CPU-friendly RandomX
summary: A withdrawn 2020 fallback proposal to move ETC to CPU-mined RandomX if the network ever dropped GPU-friendly Ethash for a SHA3 algorithm.
aliases: [ECIP-1093]
status: stub
number: 1093
ecipStatus: Withdrawn
ecipType: Standards Track
ecipCategory: Core
created: 2020-08-07
url: https://ecips.ethereumclassic.org/ECIPs/ecip-1093
sources: [https://ecips.ethereumclassic.org/ECIPs/ecip-1093, https://github.com/ethereumclassic/ECIPs/issues/329]
seeAlso: [ecip-1049, ecip-1095, ecip-1043, ecip-1099, r0n1n]
---

[[r0n1n]] wrote ECIP-1093 on 2020-08-07 during the 2020 mining algorithm debate. It was conditional. If [[ecip-1049]] or [[ecip-1095]] replaced Ethash with a SHA3 algorithm suited to ASICs, ETC would move to RandomX, a CPU-oriented proof of work, instead.

The author later asked for it to be withdrawn, writing that it had become obsolete once "a vocal opposition to changing the Ethereum Classic mining algorithm" formed. ETC kept an Ethash family algorithm and adopted Etchash through [[ecip-1099]].
