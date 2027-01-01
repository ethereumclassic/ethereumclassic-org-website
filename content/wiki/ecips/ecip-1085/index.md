---
title: Simple Subroutines for the EVM
summary: Draft port of EIP-2315 adding JUMPSUB and RETSUB subroutine opcodes to the ETC EVM. Not activated, and the Ethereum EIP was later withdrawn.
aliases: [ECIP-1085]
status: stub
number: 1085
ecipStatus: Draft
ecipType: Standards Track
ecipCategory: Core
created: 2020-02-02
url: https://ecips.ethereumclassic.org/ECIPs/ecip-1085
sources: [https://ecips.ethereumclassic.org/ECIPs/ecip-1085, https://eips.ethereum.org/EIPS/eip-2315]
---

Bob Summerwill ([[bob-summerwill]]) opened ECIP-1085 on 2020-02-02 from Greg Colvin's EIP-2315. `JUMPSUB` jumps to a `JUMPDEST` and pushes the return address on a separate return stack, and `RETSUB` returns to it, with a depth limit of 1023. The text suggests opcodes 0xbe and 0xbf. No ETC client implemented it. On Ethereum, EIP-2315 is now marked Withdrawn and superseded by the EOF proposals.
