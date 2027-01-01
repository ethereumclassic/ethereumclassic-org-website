---
title: Fixed DAG limit restriction
summary: Proposed freezing Ethash DAG and cache growth at block 10,000,000 to keep 4 GB GPUs mining. Superseded by ECIP-1099, which went live in Thanos.
aliases: [ECIP-1043]
status: stub
number: 1043
ecipStatus: Superseded
ecipType: Standards Track
ecipCategory: Core
created: 2018-04-16
url: https://ecips.ethereumclassic.org/ECIPs/ecip-1043
sources: [https://ecips.ethereumclassic.org/ECIPs/ecip-1043, https://github.com/ethereumclassic/ECIPs/issues/11, https://ecips.ethereumclassic.org/ECIPs/ecip-1099, https://medium.com/@Linzhi/ecip-1043-revisited-cd2e500b8550]
seeAlso: [ecip-1099, thanos]
---

Cody Burns and Wolf Spraul of Linzhi wrote ECIP-1043 in April 2018. The DAG grows every 30,000-block epoch and was due to pass 4 GB in late 2020, which would push many GPUs off the network. The proposal stops DAG and cache growth after block 10,000,000, when the DAG would be about 3.6 GB, while epochs keep changing the DAG contents.

The text lists other options, from collecting more data to shrinking the DAG to 1.5 GB. It was superseded by [[ecip-1099]], which doubled the epoch length instead and activated in the [[thanos]] upgrade at block 11,700,000 on 2020-11-28.
