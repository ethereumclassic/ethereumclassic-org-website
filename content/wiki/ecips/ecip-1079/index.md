---
title: Phoenix EVM and Protocol Upgrades ("Aztlán redo")
summary: Withdrawn 2020 proposal to replace Aztlán outright with a Phoenix fork, made unworkable once ECIP-1061 activated on the Mordor testnet.
aliases: [ECIP-1079]
status: stub
number: 1079
ecipStatus: Withdrawn
ecipType: Meta
created: 2020-01-19
url: https://ecips.ethereumclassic.org/ECIPs/ecip-1079
sources: [https://ecips.ethereumclassic.org/ECIPs/ecip-1079, https://github.com/ethereumclassic/ECIPs/issues/263, https://github.com/ethereumclassic/ECIPs/issues/284]
seeAlso: [ecip-1061, ecip-1078, ecip-1080, ecip-1088]
---

Bob Summerwill ([[bob-summerwill]]) wrote ECIP-1079 on 2020-01-19 as the "redo" alternative to the "fix" in [[ecip-1078]]. It would have withdrawn [[ecip-1061]] and shipped a single fork with the Blake2 precompile, cheaper alt_bn128 calls, CHAINID, cheaper calldata, net gas metering for SSTORE without dirty maps, and SELFBALANCE.

The ECIP's own note records that this route closed when Aztlán activated on Mordor, since the original fork could no longer be withdrawn. It was withdrawn, and Phoenix ([[ecip-1088]]) went to mainnet instead.
