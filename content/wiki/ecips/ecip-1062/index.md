---
title: Submit Block RPC
summary: A draft proposal for an eth_submitBlock RPC method so miners can submit full blocks without keeping an unlocked account on the node.
aliases: [ECIP-1062]
status: stub
number: 1062
ecipStatus: Draft
ecipType: Standards Track
ecipCategory: Interface
created: 2019-06-26
url: https://ecips.ethereumclassic.org/ECIPs/ecip-1062
sources:
  - {url: https://ecips.ethereumclassic.org/ECIPs/ecip-1062, title: ECIP-1062 Submit Block RPC}
---

## What It Proposes

ECIP-1062 was written by [[zachary-belford]] and created on 2019-06-26. It specifies an `eth_submitBlock` method, written in OpenRPC, that takes a complete block, validates it and broadcasts it to peers, returning whether the block was accepted.

The author's aim was to let miners set a reward address other than the node's etherbase, so mining keys need not sit unlocked on the node. It works like `eth_submitWork` with fewer steps. It is a Draft.
