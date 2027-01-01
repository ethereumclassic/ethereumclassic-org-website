---
title: Account Versioning Extension for Contract Creation Transaction
summary: A draft extension to ECIP-1040 adding a version field to contract creation transactions so they can deploy contracts of any supported version.
aliases: [ECIP-1068]
status: stub
number: 1068
ecipStatus: Draft
ecipType: Standards Track
ecipCategory: Core
created: 2019-06-24
url: https://ecips.ethereumclassic.org/ECIPs/ecip-1068
sources:
  - {url: https://ecips.ethereumclassic.org/ECIPs/ecip-1068, title: ECIP-1068 Account Versioning Extension for Contract Creation Transaction}
  - {url: https://github.com/ethereumclassic/ECIPs/issues/169, title: Account versioning extensions discussion}
seeAlso: [ecip-1040, ecip-1069]
---

## What It Proposes

ECIP-1068 was written by [[wei-tang]] and created on 2019-06-24. Under the base account versioning of [[ecip-1040]], a creation transaction can only deploy the newest version. This ECIP adds a `version` field to creation transactions, signed alongside the other fields as in EIP-155. An unsupported version or failed validation returns out-of-gas.

The author wrote that it is needed once there are separate virtual machines such as eWasm. It changes only the transaction format. It is a Draft with no implementation. [[ecip-1069]] covers the same idea for contracts creating contracts.
