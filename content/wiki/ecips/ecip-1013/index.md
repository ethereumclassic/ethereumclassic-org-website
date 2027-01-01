---
title: ETC On-Chain Cryptographic Signing and Authentication Protocol
summary: A draft best practice for proving software releases on chain, by turning a binary's SHA-256 hash into an ETC address and funding it from a known project account.
aliases: [ECIP-1013, ECBP-1013]
status: stub
number: 1013
ecipStatus: Draft
ecipType: Standards Track
ecipCategory: ECBP
created: 2016-10-10
url: https://ecips.ethereumclassic.org/ECIPs/ecip-1013
sources:
  - {url: https://ecips.ethereumclassic.org/ECIPs/ecip-1013, title: ECIP-1013 ETC On-Chain Cryptographic Signing and Authentication Protocol}
seeAlso: [cody-burns]
---

Written by [[cody-burns]] and created on 2016-10-10, ECIP-1013 targets a forked repository that republishes malicious binaries with fresh hashes. The release team uses the SHA-256 hash of a file as a private key, derives its public address, and sends a small amount of ETC to it from a publicly known project account. Anyone can hash the file, derive the same address and check that the funding transaction came from the project.

The method needs no protocol change. The text suggests block explorers add drag-and-drop file hashing so users can verify releases. It remains a Draft in the ECBP category.
