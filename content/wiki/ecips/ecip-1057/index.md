---
title: Cold Staking
summary: A rejected 2019 proposal to pay a share of ETC block rewards to holders who lock coins in a staking contract, modelled on Callisto Network.
aliases: [ECIP-1057]
status: stub
number: 1057
ecipStatus: Rejected
ecipType: Standards Track
ecipCategory: Core
created: 2019-03-31
url: https://ecips.ethereumclassic.org/ECIPs/ecip-1057
sources:
  - {url: https://ecips.ethereumclassic.org/ECIPs/ecip-1057, title: ECIP-1057 Cold Staking}
  - {url: https://github.com/ethereumclassic/ECIPs/issues/65, title: ECIP-1057 discussion}
  - {url: https://github.com/ethereumclassic/ECIPs/pull/230, title: Reject ECIP-1057 Cold Staking}
seeAlso: [ecip-1017]
---

## What It Proposed

ECIP-1057 was written by [[dexaran]] and created on 2019-03-31. It proposed sending a share of each block reward to "cold stakers" who lock ETC in a contract for 27 days, split in proportion to the amount locked. The share would start at 40% and rise by 5% at blocks 15,000,000 and 20,000,000, the reward reduction points of [[ecip-1017]]. The author stated it was not a consensus protocol and did not change total issuance, only who receives it. A working version already ran on Callisto Network.

The ECIP was marked Rejected in February 2020 ([PR 230](https://github.com/ethereumclassic/ECIPs/pull/230)).
