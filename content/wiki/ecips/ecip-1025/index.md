---
title: Precompiled Contracts for zkSNARK Verification
summary: A draft to add alt_bn128 curve addition, multiplication and pairing precompiles for zkSNARK checks. The same precompiles reached ETC in Atlantis in 2019.
aliases: [ECIP-1025]
status: stub
number: 1025
ecipStatus: Draft
ecipType: Standards Track
ecipCategory: Core
created: 2017-06-29
url: https://ecips.ethereumclassic.org/ECIPs/ecip-1025
sources:
  - {url: https://ecips.ethereumclassic.org/ECIPs/ecip-1025, title: ECIP-1025 Precompiled Contracts for zkSNARK Verification}
  - {url: https://ecips.ethereumclassic.org/ECIPs/ecip-1054, title: ECIP-1054 Atlantis EVM and Protocol Upgrades}
  - {url: https://eips.ethereum.org/EIPS/eip-196, title: EIP-196}
  - {url: https://eips.ethereum.org/EIPS/eip-197, title: EIP-197}
seeAlso: [ecip-1054, atlantis, ecip-1026, wei-tang]
---

[[wei-tang]] created ECIP-1025 on 2017-06-29, combining EIP-212 and EIP-213. It defines precompiled contracts at addresses 0x6 (point addition), 0x7 (scalar multiplication) and 0x8 (optimal ate pairing check) on the alt_bn128 curve. With them, contracts can verify zkSNARK proofs within the block gas limit, which allows private transfers such as mixers. Gas costs were left to be decided.

The ECIP is still a Draft. The same functions arrived on ETC through EIP-196 and EIP-197, which [[ecip-1054]] activated in the [[atlantis]] fork at block 8,772,000 on 2019-09-12.
