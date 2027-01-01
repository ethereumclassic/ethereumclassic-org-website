---
title: Cliquey proof-of-authority consensus protocol
summary: A draft second version of the Clique proof-of-authority engine, drawing on problems seen running the Görli and Kotti cross-client testnets.
aliases: [ECIP-1060]
status: stub
number: 1060
ecipStatus: Draft
ecipType: Standards Track
ecipCategory: Core
created: 2019-04-19
url: https://ecips.ethereumclassic.org/ECIPs/ecip-1060
sources:
  - {url: https://ecips.ethereumclassic.org/ECIPs/ecip-1060, title: ECIP-1060 Cliquey proof-of-authority consensus protocol}
  - {url: https://github.com/goerli/eips-poa/issues/12, title: Cliquey discussion}
  - {url: https://eips.ethereum.org/EIPS/eip-225, title: EIP-225 Clique proof-of-authority consensus protocol}
seeAlso: [ecip-1048, kotti]
---

## What It Proposes

ECIP-1060 was written by Aidan Hyman of [[chainsafe]] and [[talha-cross]] and created on 2019-04-19. It requires [[ecip-1048]] and describes Cliquey, previously called "Clique v2", as a successor to the Clique engine of EIP-225.

The motivation was that the [[kotti]] and Görli testnets, which ran Clique across several client implementations, got stuck several times. Cliquey specifies signer voting, in-turn and out-of-turn block scores and a minimum wait for out-of-turn blocks so that clients behave the same way. It is a Draft. Kotti continued to run on Clique.
