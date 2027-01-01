---
title: Account Versioning Extension for CREATE and CREATE2
summary: A draft extension to ECIP-1040 adding VCREATE and VCREATE2 opcodes so a contract can create sub-contracts of a chosen version.
aliases: [ECIP-1069]
status: stub
number: 1069
ecipStatus: Draft
ecipType: Standards Track
ecipCategory: Core
created: 2019-06-24
url: https://ecips.ethereumclassic.org/ECIPs/ecip-1069
sources:
  - {url: https://ecips.ethereumclassic.org/ECIPs/ecip-1069, title: ECIP-1069 Account Versioning Extension for CREATE and CREATE2}
  - {url: https://github.com/ethereumclassic/ECIPs/issues/169, title: Account versioning extensions discussion}
seeAlso: [ecip-1040, ecip-1068]
---

## What It Proposes

ECIP-1069 was written by [[wei-tang]] and created on 2019-06-24. It defines two opcodes, `VCREATE` at `0xf6` and `VCREATE2` at `0xf7`, which work like `CREATE` and `CREATE2` with an extra `version` argument. Clients keep a fixed list of deployable versions, and any other version returns out-of-gas.

The author described it as an optional add-on to [[ecip-1040]], useful for cases such as upgradable contracts. It is a Draft with no implementation. [[ecip-1068]] covers the same idea for creation transactions.
