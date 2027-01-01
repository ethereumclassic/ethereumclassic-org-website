---
title: Modexp Precompiled Contract
summary: A draft for a big-integer modular exponentiation precompile at address 0x05, for RSA checks in the EVM. The same precompile reached ETC in Atlantis in 2019.
aliases: [ECIP-1026]
status: stub
number: 1026
ecipStatus: Draft
ecipType: Standards Track
ecipCategory: Core
created: 2017-06-28
url: https://ecips.ethereumclassic.org/ECIPs/ecip-1026
sources:
  - {url: https://ecips.ethereumclassic.org/ECIPs/ecip-1026, title: ECIP-1026 Modexp Precompiled Contract}
  - {url: https://ecips.ethereumclassic.org/ECIPs/ecip-1054, title: ECIP-1054 Atlantis EVM and Protocol Upgrades}
  - {url: https://eips.ethereum.org/EIPS/eip-198, title: EIP-198}
seeAlso: [ecip-1054, atlantis, ecip-1025, wei-tang]
---

[[wei-tang]] created ECIP-1026 on 2017-06-28. The precompile takes the lengths of a base, exponent and modulus followed by the values, and returns `BASE**EXPONENT % MODULUS`. Gas is charged from the modulus or base length and the size of the exponent, so common exponents such as 3 and 65537 stay cheap. The aim is efficient RSA verification and other number-theory cryptography inside contracts.

The ECIP remains a Draft. The same function, EIP-198, was activated on ETC by [[ecip-1054]] in the [[atlantis]] fork at block 8,772,000 on 2019-09-12.
