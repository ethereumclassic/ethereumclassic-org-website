---
title: Token standard
summary: A draft token standard by Dexaran, the ETC version of ERC-223, that calls a handler on receiving contracts so tokens are not lost when sent to them.
aliases: [ECIP-1021, ECBP-1021]
status: stub
number: 1021
ecipStatus: Draft
ecipType: Standards Track
ecipCategory: ECBP
created: 2017-03-07
url: https://ecips.ethereumclassic.org/ECIPs/ecip-1021
sources:
  - {url: https://ecips.ethereumclassic.org/ECIPs/ecip-1021, title: ECIP-1021 Token standard}
  - {url: https://github.com/ethereum/EIPs/issues/223, title: EIP-223 discussion}
  - {url: https://eips.ethereum.org/EIPS/eip-223, title: ERC-223 Token}
seeAlso: [dexaran]
---

[[dexaran]] filed ECIP-1021 on 2017-03-07, in parallel with EIP-223 on Ethereum. It names two ERC-20 problems. A receiving contract is never told about an incoming transfer, and tokens sent to a contract that cannot handle them are stuck there for good. Under the proposal, `transfer` checks whether the recipient has code and, if so, calls its `fallbackToken` function, so a contract can accept or reject the tokens the way it handles ether. It remains a Draft in the ECBP category.
