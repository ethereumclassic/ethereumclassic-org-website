---
title: Hard-cap gas-limit in protocol
summary: Withdrawn 2020 proposal to replace miner gas limit voting on ETC with a fixed in-protocol curve starting at 2 million gas.
aliases: [ECIP-1084]
status: stub
number: 1084
ecipStatus: Withdrawn
ecipType: Standards Track
ecipCategory: Core
created: 2020-01-17
url: https://ecips.ethereumclassic.org/ECIPs/ecip-1084
sources: [https://ecips.ethereumclassic.org/ECIPs/ecip-1084, https://github.com/ethereumclassic/ECIPs/issues/260, https://ecips.ethereumclassic.org/ECIPs/ecip-1047]
seeAlso: [ecip-1047]
---

Bob Summerwill ([[bob-summerwill]]) wrote ECIP-1084 on 2020-01-17. It argues that miner voting lets the gas limit rise faster than full nodes can keep up with state growth. From an activation block the limit would follow a linear or exponential curve from an initial 2,000,000 gas, with the rate left to be decided. It goes further than [[ecip-1047]], which asked miners to lower the limit voluntarily. The proposal was withdrawn.
