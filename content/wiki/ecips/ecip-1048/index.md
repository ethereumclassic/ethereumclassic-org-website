---
title: Clique proof-of-authority consensus protocol
summary: Clique proof-of-authority consensus, adopted from Ethereum's EIP-225 in 2019 for the Kotti cross-client ETC testnet.
aliases: [ECIP-1048]
status: stub
number: 1048
ecipStatus: Final
ecipType: Standards Track
ecipCategory: Core
created: 2017-03-06
url: https://ecips.ethereumclassic.org/ECIPs/ecip-1048
sources: [https://ecips.ethereumclassic.org/ECIPs/ecip-1048, https://github.com/ethereumclassic/ECIPs/pull/7, https://github.com/ethereum/EIPs/issues/225]
seeAlso: [kotti]
---

Clique was written by Péter Szilágyi for go-ethereum as [EIP-225](https://github.com/ethereum/EIPs/issues/225), after spam attacks on Ethereum's Ropsten proof-of-work testnet in 2017. Authorised signers take turns sealing blocks, and signers vote other signers in or out, using existing header fields so that clients can add it with little code.

[[talha-cross]] opened [PR 7](https://github.com/ethereumclassic/ECIPs/pull/7) on 2019-01-07 to adopt it as ECIP-1048 "in preparation of the Kotti cross-client proof-of-authority testnet". It was merged on 2019-01-14 and is Final. The [[kotti|Kotti]] testnet runs on it.
