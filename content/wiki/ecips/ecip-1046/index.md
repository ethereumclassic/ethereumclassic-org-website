---
title: Precompiled contract for verification of Merkle Inclusion Proofs
summary: Draft precompile at address 0x9 that checks Bitcoin-style Merkle inclusion proofs cheaply, to help cross-chain proofs such as NIPoPoWs on ETC.
aliases: [ECIP-1046]
status: stub
number: 1046
ecipStatus: Draft
ecipType: Standards Track
ecipCategory: Core
created: 2018-08-02
url: https://ecips.ethereumclassic.org/ECIPs/ecip-1046
sources: [https://ecips.ethereumclassic.org/ECIPs/ecip-1046, https://nipopows.com/]
---

Kostis Karantias and Dionysis Zindros proposed ECIP-1046 in August 2018. Checking a Merkle proof in EVM bytecode costs a lot of gas, so the proposal adds `MERKLEVERIFY`, a precompiled contract that takes a root, a leaf, a 64-bit leaf index and the sibling hashes, and returns zero when the proof holds.

It hashes with double SHA-256 to match Bitcoin and Bitcoin Cash, so ETC contracts could check that a transaction sits in one of their blocks. The motivation cites [NIPoPoWs](https://nipopows.com/). The gas cost was never set and the proposal remains a Draft.
