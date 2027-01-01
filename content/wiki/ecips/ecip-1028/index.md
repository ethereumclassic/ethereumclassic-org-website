---
title: Private Sidechain checkpoints
summary: A draft for private Proof of Authority chains to post hashed state checkpoints to a contract on ETC mainnet, following the ECIP-1027 sidechain design.
aliases: [ECIP-1028]
status: stub
number: 1028
ecipStatus: Draft
ecipType: Standards Track
ecipCategory: Interface
created: 2017-07-18
url: https://ecips.ethereumclassic.org/ECIPs/ecip-1028
sources:
  - {url: https://ecips.ethereumclassic.org/ECIPs/ecip-1028, title: ECIP-1028 Private Sidechain checkpoints}
  - {url: https://ecips.ethereumclassic.org/ECIPs/ecip-1027, title: ECIP-1027 Scaling ETC with Sidechains}
seeAlso: [ecip-1027, igor-artamonov]
---

[[igor-artamonov]] wrote ECIP-1028 on 2017-07-18 as part of the [[ecip-1027]] design. Trusted nodes of a private PoA chain call `makeCheckpoint` on an ETC contract every N blocks. Each checkpoint is the hash of the state root and block height, so no private data reaches the public chain. If the private chain splits, its peers follow the branch that matches the latest checkpoint. The sample contract and Go code are illustrative only. The ECIP remains a Draft.
