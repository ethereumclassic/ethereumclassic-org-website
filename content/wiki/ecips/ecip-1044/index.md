---
title: Formalize IPFS hash into ECNS (Ethereum Classic Name Service) resolver
summary: Draft best practice from Portal Network for storing IPFS content hashes in ECNS, the Ethereum Classic Name Service, through a public resolver.
aliases: [ECIP-1044, ECBP-1044]
status: stub
number: 1044
ecipStatus: Draft
ecipType: Standards Track
ecipCategory: ECBP
created: 2018-05-12
url: https://ecips.ethereumclassic.org/ECIPs/ecip-1044
sources: [https://ecips.ethereumclassic.org/ECIPs/ecip-1044, https://www.npmjs.com/package/multihashes]
---

Phyrex Tsai and the Portal Network team wrote ECIP-1044 in May 2018. IPFS identifies files with base58 multihashes, while ETC contracts store bytes. The proposal converts the base58 string to bytes and stores it with `setMultihash(bytes32 node, bytes hash)` on the ECNS public resolver, and reads it back with `multihash(bytes32 node)`, using the [multihashes](https://www.npmjs.com/package/multihashes) library for the conversion.

It is filed as an ECBP (best practice) and remains a Draft.
