---
title: Simple Interactive URI Scheme
summary: Draft URI scheme, based on Bitcoin's BIP 21, for payment and contract-call links and QR codes that carry an ETC address, chain id, amount and call data.
aliases: [ECIP-1037]
status: stub
number: 1037
ecipStatus: Draft
ecipType: Standards Track
ecipCategory: Interface
created: 2017-09-09
url: https://ecips.ethereumclassic.org/ECIPs/ecip-1037
sources: [https://ecips.ethereumclassic.org/ECIPs/ecip-1037, https://github.com/bitcoin/bips/blob/master/bip-0021.mediawiki]
---

Cody Burns wrote ECIP-1037 in September 2017, basing it on Bitcoin's [BIP 21](https://github.com/bitcoin/bips/blob/master/bip-0021.mediawiki). It defines `ethereum:` links whose path is an address and whose query carries an EIP-155 chain id, an amount in ETC, gas price, gas limit, nonce, call data, a label and a message, so a web page, QR code or NFC tag can hand a wallet a ready transaction.

The text requires that clients never act on such a link without the user's approval. The proposal is still a Draft in the [ECIPs repository](https://ecips.ethereumclassic.org/ECIPs/ecip-1037).
