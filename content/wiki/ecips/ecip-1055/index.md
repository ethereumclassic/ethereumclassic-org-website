---
title: Flyclient - Succinct PoW Using Merkle Mountain Ranges
summary: A draft proposal to add a Merkle Mountain Range root to ETC block headers so light clients can verify chain work with FlyClient proofs.
aliases: [ECIP-1055]
status: draft
number: 1055
ecipStatus: Draft
ecipType: Standards Track
ecipCategory: Core
created: 2019-03-12
url: https://ecips.ethereumclassic.org/ECIPs/ecip-1055
sources:
  - {url: https://ecips.ethereumclassic.org/ECIPs/ecip-1055, title: ECIP-1055 Flyclient}
  - {url: https://github.com/ethereumclassic/ECIPs/issues/144, title: ECIP-1055 discussion}
  - {url: https://eprint.iacr.org/2019/226.pdf, title: "FlyClient, Super-Light Clients for Cryptocurrencies"}
---

## What It Proposes

ECIP-1055 was written by Zac Mitton and created on 2019-03-12. It adds one field to each block header, the root of a Merkle Mountain Range over all previous blocks. With that root a verifier can sample a small set of headers and check the cumulative proof-of-work of the whole chain in logarithmic rather than linear time, following the [FlyClient paper](https://eprint.iacr.org/2019/226.pdf).

The author's stated goal was proofs under 3 MB, small enough for mobile wallets and other light clients to check the chain without syncing. It is a Draft and has not been scheduled for any ETC hard fork.
