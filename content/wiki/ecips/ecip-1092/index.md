---
title: 51-percent attack solution PirlGuard by Callisto
summary: A withdrawn 2020 proposal by Dexaran to add PirlGuard, which makes a node demand penalty blocks before it accepts a privately mined chain.
aliases: [ECIP-1092]
status: draft
number: 1092
ecipStatus: Withdrawn
ecipType: Standards Track
ecipCategory: Core
created: 2020-07-08
url: https://ecips.ethereumclassic.org/ECIPs/ecip-1092
sources:
  - https://ecips.ethereumclassic.org/ECIPs/ecip-1092
  - https://github.com/ethereumclassic/ECIPs/issues/327
  - https://github.com/EthereumCommonwealth/go-callisto/blob/master/core/pirl_guard.go
  - {url: https://ethereumclassic.org/blog/2020-09-25-core-devs-call-51-attack-solutions, title: "Core Devs Call: 51% Attack Solutions", date: 2020-09-25}
seeAlso: [dexaran, ethereum-commonwealth, attack-2020-08-a, ecip-1100]
---

Dexaran of Ethereum Commonwealth filed ECIP-1092 on 2020-07-08, after the 51% attacks on ETC in January 2019 and August 2020. It proposed the PirlGuard protocol already used by Pirl and Callisto Network. A peer offering a privately mined branch would have to mine extra "penalty" blocks, in proportion to the number of public blocks the reorg would revert, before nodes switched to it.

The ECIP pointed to a Go reference implementation in go-callisto. At the 2020-09-25 core devs call on 51% attack solutions it was skipped because nobody spoke in favour of it. It was later withdrawn, and ETC adopted [[ecip-1100]] (MESS) instead.
