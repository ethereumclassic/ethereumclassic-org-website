---
title: Methods to Merge Ethereum Blockchains Together
summary: A draft technical exploration of how two Ethereum-like chains could merge into one, using account versioning and replay protection.
aliases: [ECIP-1071]
status: draft
number: 1071
ecipStatus: Draft
ecipType: Standards Track
ecipCategory: Core
created: 2019-08-02
url: https://ecips.ethereumclassic.org/ECIPs/ecip-1071
sources:
  - {url: https://ecips.ethereumclassic.org/ECIPs/ecip-1071, title: ECIP-1071 Methods to Merge Ethereum Blockchains Together}
  - {url: https://github.com/sorpaas/EIPs/issues/8, title: ECIP-1071 discussion}
seeAlso: [ecip-1040]
---

## What It Proposes

ECIP-1071 was written by [[wei-tang]] and created on 2019-08-02. It states that it explores technical options only and does not endorse merging Ethereum and Ethereum Classic or any other pair of chains.

At the fork height a miner produces an empty block on each chain, each recording the other's state root, and the "mergee" chain then stops being mined. The merged chain keeps both states under a combined state root, accepts transactions with either chain id, and uses the account versioning of [[ecip-1040]] to run each side's accounts under its original EVM rules. Three new opcodes let contracts cross between the two sides. It is a Draft.
