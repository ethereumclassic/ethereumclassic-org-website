---
title: Fork 2 (Stinger) Frame Transactions and Protocol Upgrades
summary: Draft Meta ECIP for the Stinger hard fork, adding frame transactions and the EIPs they need, so ETC accounts can move to post-quantum signatures.
aliases: [ECIP-1133]
status: draft
number: 1133
ecipStatus: Draft
ecipType: Meta
created: 2026-12-05
url: https://ecips.ethereumclassic.org/ECIPs/ecip-1133
sources:
  - {url: https://ecips.ethereumclassic.org/ECIPs/ecip-1133, title: "ECIP-1133: Fork 2 (Stinger) Frame Transactions and Protocol Upgrades"}
  - {url: https://github.com/orgs/ethereumclassic/discussions/593, title: ECIPs discussion 593}
seeAlso: [stinger, ecip-1131, ecip-1132, hegota, glamsterdam]
---

[[cody-burns]], [[diego-ll]] and [[istora-mandiri]] created ECIP-1133 on 2026-12-05. It defines the [[stinger]] hard fork, which brings EIP-8141, frame transactions, to ETC in the form Ethereum activates in [[hegota]].

In a frame transaction the account's own code or a verifier in the protocol approves the transaction. EIP-8141 defines two verifiers, secp256k1 and the post-quantum leanSPHINCS scheme. EIP-7851 lets an account switch off its ECDSA key, and the change is one-way.

The other ten EIPs are EIP-2780, EIP-7623, EIP-7708, EIP-7778, EIP-7825, EIP-7928, EIP-7976, EIP-8037, EIP-8038 and EIP-8246. Eight of them come from Ethereum's Amsterdam upgrade, part of [[glamsterdam]].

The fork requires [[ecip-1132|ECIP-1132]] and [[ecip-1131|ECIP-1131]]. Its authors expect it to change before it leaves Draft, because the Ethereum drafts it follows are still changing. The activation blocks for Mordor and mainnet are TBD.
