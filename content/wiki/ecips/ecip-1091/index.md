---
title: Fork identifier (forkid) protocol fork list specification v2
summary: Lists the fork blocks ETC clients use to compute the EIP-2124 fork identifier, leaving out the DAO fork block and ECIP-1017 era blocks.
aliases: [ECIP-1091, ECBP-1091]
status: draft
number: 1091
ecipStatus: Active
ecipType: Standards Track
ecipCategory: ECBP
created: 2020-06-03
url: https://ecips.ethereumclassic.org/ECIPs/ecip-1091
sources: [https://ecips.ethereumclassic.org/ECIPs/ecip-1091, https://github.com/ethereumclassic/ECIPs/issues/294, https://eips.ethereum.org/EIPS/eip-2124, https://eips.ethereum.org/EIPS/eip-2364]
seeAlso: [ecip-1082, ecip-1017, meowsbits, dao-fork]
relations:
  supersedes: [ecip-1082]
---

EIP-2124 lets peers compare a short fork identifier (`forkid`) during the eth/64 handshake so nodes on different chains stop wasting connections. The identifier is a checksum of the genesis hash and past fork blocks, so every client on a network has to agree on the list.

ECIP-1091, written by meowsbits on 2020-06-03 and superseding [[ecip-1082]], fixes that list for Ethereum Classic. It excludes the DAO fork block (1,920,000 on mainnet), which ETC never took, and the blocks where [[ecip-1017]] reduces the block reward, since those are not protocol forks. It gives worked `FORK_HASH` and `FORK_NEXT` values for mainnet and the test networks. Its status is Active.
