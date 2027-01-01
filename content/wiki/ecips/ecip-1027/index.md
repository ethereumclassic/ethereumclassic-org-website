---
title: Scaling ETC with Sidechains
summary: A draft design for sidechains on cheaper consensus such as PoA or PoS that record checkpoints in a contract on ETC mainnet, with no fork needed.
aliases: [ECIP-1027]
status: stub
number: 1027
ecipStatus: Draft
ecipType: Standards Track
ecipCategory: Interface
created: 2017-07-17
url: https://ecips.ethereumclassic.org/ECIPs/ecip-1027
sources:
  - {url: https://ecips.ethereumclassic.org/ECIPs/ecip-1027, title: ECIP-1027 Scaling ETC with Sidechains}
  - {url: https://ecips.ethereumclassic.org/ECIPs/ecip-1028, title: ECIP-1028 Private Sidechain checkpoints}
seeAlso: [ecip-1028, igor-artamonov, proof-of-work]
---

[[igor-artamonov]] of ETCDEV wrote ECIP-1027 on 2017-07-17. A sidechain runs its own consensus and periodically writes its height, difficulty and state to a checkpoint contract on the ETC main chain. Sidechain nodes read those checkpoints to decide which fork of the sidechain to follow, so the sidechain borrows security from ETC's proof of work. Mainnet needs no change. The ECIP describes the general idea and leaves the details to follow-up proposals such as [[ecip-1028]]. It remains a Draft.
