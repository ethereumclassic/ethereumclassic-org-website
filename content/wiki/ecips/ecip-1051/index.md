---
title: Ethereum Classic Treasury system
summary: Dexaran's 2018 proposal to split each block reward between the miner and two treasury addresses. Rejected on 2020-02-05 as contrary to ECIP-1017.
aliases: [ECIP-1051]
status: stub
number: 1051
ecipStatus: Rejected
ecipType: Standards Track
ecipCategory: Core
created: 2018-12-31
url: https://ecips.ethereumclassic.org/ECIPs/ecip-1051
sources: [https://ecips.ethereumclassic.org/ECIPs/ecip-1051, https://github.com/ethereumclassic/ECIPs/pull/229, https://github.com/ethereumclassic/ECIPs/issues/284]
seeAlso: [ecip-1017, ecip-1052]
---

Dexaran of Ethereum Commonwealth wrote ECIP-1051 on 2018-12-31, shortly after ETCDEV shut down for lack of funds. Modelled on the Callisto Network treasury, it would send two parts of every base block reward to two system treasury addresses and the rest to the miner, keeping the total issuance of [[ecip-1017]].

Bob Summerwill proposed rejection in [PR 229](https://github.com/ethereumclassic/ECIPs/pull/229), citing no work on it and "broad consensus that changing the block rewards to add treasury model is unacceptable". It was approved on the [Core Devs Call](https://github.com/ethereumclassic/ECIPs/issues/284) and merged on 2020-02-05.
