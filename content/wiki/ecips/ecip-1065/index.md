---
title: Kunming EVM and Protocol Upgrades
summary: A draft Meta ECIP for a Kunming upgrade adding a versioned EVM without observable gas costs, so later changes cannot break existing contracts.
aliases: [ECIP-1065]
status: stub
number: 1065
ecipStatus: Draft
ecipType: Meta
created: 2019-10-05
url: https://ecips.ethereumclassic.org/ECIPs/ecip-1065
sources:
  - {url: https://ecips.ethereumclassic.org/ECIPs/ecip-1065, title: ECIP-1065 Kunming EVM and Protocol Upgrades}
  - {url: https://eips.ethereum.org/EIPS/eip-1702, title: EIP-1702 Generalized Account Versioning Scheme}
seeAlso: [ecip-1040]
---

## What It Proposes

ECIP-1065 was written by [[wei-tang]] and created on 2019-10-05. It enables account versioning (EIP-1702, the basis of [[ecip-1040]]). Existing contracts stay on version 0. A new version 1 removes all observable gas behaviour from the EVM, turning out-of-gas into a failure of the whole transaction, and refuses to deploy code that uses unassigned opcodes.

The author argued that once version 1 exists, gas repricing and new opcodes can be added to it without breaking deployed contracts, though Solidity would need changes to target it. No mainnet block was set. It is a Draft.
