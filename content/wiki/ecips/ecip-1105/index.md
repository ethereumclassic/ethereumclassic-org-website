---
title: Ancestor Hash Appended Type Transactions
summary: A draft for a new transaction type that names an ancestor block hash and is only valid on chains that contain that block.
aliases: [ECIP-1105]
status: draft
number: 1105
ecipStatus: Draft
ecipType: Standards Track
ecipCategory: Core
created: 2021-04-20
url: https://ecips.ethereumclassic.org/ECIPs/ecip-1105
sources: [https://ecips.ethereumclassic.org/ECIPs/ecip-1105, https://github.com/ethereumclassic/ECIPs/issues/422, https://eips.ethereum.org/EIPS/eip-2718]
seeAlso: [meowsbits, ecip-1106, ecip-1100, ecip-1103]
---

meowsbits opened ECIP-1105 on 2021-04-20. It defines an EIP-2718 transaction of type `0x4` that adds an `ancestorHash` field to the access list transaction format that ETC adopted in [[ecip-1103]]. A block that includes such a transaction is valid only if the named hash is a canonical ancestor of that block.

The sender can tie a payment to the chain they saw, so the transaction cannot be replayed onto a competing branch that lacks that block, and can make one transaction depend on another that is already in an earlier block. No fork block has been set and the ECIP remains a Draft.
