---
title: Zero Base Fee
summary: Draft ECIP that brings EIP-1559 transactions to ETC with the base fee fixed at zero in every block, so nothing is burned and miners keep the whole fee.
aliases: [ECIP-1131]
status: draft
number: 1131
ecipStatus: Draft
ecipType: Standards Track
ecipCategory: Core
created: 2026-12-03
url: https://ecips.ethereumclassic.org/ECIPs/ecip-1131
sources:
  - {url: https://ecips.ethereumclassic.org/ECIPs/ecip-1131, title: "ECIP-1131: Zero Base Fee"}
  - {url: https://github.com/orgs/ethereumclassic/discussions/593, title: ECIPs discussion 593}
seeAlso: [wasp, stinger, london, ecip-1132, ecip-1104]
---

[[cody-burns]], [[diego-ll]] and [[istora-mandiri]] created ECIP-1131 on 2026-12-03. It activates EIP-1559, from Ethereum's [[london]] upgrade, with one change. The `baseFeePerGas` field of every block is the constant 0, where Ethereum computes it from the block before.

Nothing is burned, and the miner receives the whole effective gas price. The elasticity multiplier is 1, so block capacity stays the same. Type 0 and type 1 transactions remain valid beside the new type 2.

ETC needs the format for upgrades that build on it. EIP-7702 is a typed transaction with the EIP-1559 fee fields, and EIP-8141, frame transactions, requires EIP-1559. [[ecip-1104|ECIP-1104]] left EIP-1559 out of [[mystique]] because a burned base fee conflicts with the monetary policy of [[ecip-1017|ECIP-1017]], and a base fee of zero burns nothing.

The ECIP sets no block of its own. [[ecip-1132|ECIP-1132]] lists it for the [[wasp]] fork.
