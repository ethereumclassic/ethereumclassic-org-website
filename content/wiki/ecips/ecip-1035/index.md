---
title: Ethereum Classic Privacy Enhanced Stealth Address Schema
summary: A draft stealth address scheme based on CryptoNote, so an ETC user can publish one address and receive payments on one-time addresses others cannot link.
aliases: [ECIP-1035]
status: stub
number: 1035
ecipStatus: Draft
ecipType: Standards Track
ecipCategory: Interface
created: 2017-09-05
url: https://ecips.ethereumclassic.org/ECIPs/ecip-1035
sources:
  - {url: https://ecips.ethereumclassic.org/ECIPs/ecip-1035, title: ECIP-1035 Ethereum Classic Privacy Enhanced Stealth Address Schema}
seeAlso: [cody-burns]
---

[[cody-burns]] wrote ECIP-1035 on 2017-09-05. Each user holds a spend key pair and a view key pair. A sender picks a random key, derives a one-time destination address from the recipient's public keys, and places the random public key in the transaction data behind a `0x00` halt byte and a version byte. Only the recipient can scan for these payments and derive the private key that spends them. The scheme follows the CryptoNote whitepaper and needs privacy-enhanced nodes. It remains a Draft.
