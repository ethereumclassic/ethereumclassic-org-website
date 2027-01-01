---
title: Generalized Account Versioning Scheme
summary: Draft that adds a version field to accounts so new or changed EVM versions can run beside old ones while existing contracts keep their old behaviour.
aliases: [ECIP-1040]
status: stub
number: 1040
ecipStatus: Draft
ecipType: Standards Track
ecipCategory: Core
created: 2017-12-30
url: https://ecips.ethereumclassic.org/ECIPs/ecip-1040
sources: [https://ecips.ethereumclassic.org/ECIPs/ecip-1040, https://github.com/ethereumclassic/ECIPs/issues/169]
---

Wei Tang (sorpaas) proposed ECIP-1040 in December 2017. It adds a fifth field, `version`, to account state. Code always runs under the version stored with it, and `CREATE` and `CREATE2` deploy children with the parent's version, so a hard fork can change the virtual machine for new contracts without changing old ones. Version-zero accounts keep the four-field encoding.

The text also points at a future on-chain WebAssembly machine as a use. The proposal stays a Draft, with discussion in [issue 169](https://github.com/ethereumclassic/ECIPs/issues/169).
