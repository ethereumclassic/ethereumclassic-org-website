---
title: Status Codes
summary: FISSION status codes, a shared one-byte set of smart contract result codes in the style of HTTP statuses, Final as an ETC best practice.
aliases: [ECIP-1050, ECBP-1050]
status: stub
number: 1050
ecipStatus: Final
ecipType: Standards Track
ecipCategory: ECBP
created: 2018-12-03
url: https://ecips.ethereumclassic.org/ECIPs/ecip-1050
sources: [https://ecips.ethereumclassic.org/ECIPs/ecip-1050, https://fission.codes/blockchain/ethclassic]
---

Brooklyn Zelenka and Boris Mann of FISSION wrote ECIP-1050 in December 2018. Contracts return a status byte as the first return value. The high nibble names a category (generic, permission, find or match, negotiation, availability and others) and the low nibble a reason such as failure, success or awaiting, so other contracts can react without a human and wallets can show translated messages.

The codes sit beside `revert` with a reason and need no protocol change. ECIP-1050 is an ECBP (best practice) and its status is Final.
