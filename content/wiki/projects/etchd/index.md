---
title: Etchd
aliases: [etchd.app]
summary: Proof-of-existence service that rolls submitted hashes and the latest blocks of about 35 other chains into one Merkle root each minute and records it on Ethereum Classic.
status: draft
categories: [dapp]
links:
  - {kind: homepage, url: https://etchd.app}
  - {kind: docs, url: https://etchd.app/about}
  - {kind: explorer, url: https://etc.blockscout.com/address/0x456C7d9251D56bf437ca003598Ab16F078C9E662}
platforms: [web]
sources:
  - {url: https://etchd.app, title: Etchd, date: 2026-11-30}
  - {url: https://etchd.app/about, title: About Etchd, date: 2026-11-30}
  - {url: https://etchd.app/v1/signers, title: Etchd signers, date: 2026-11-30}
  - {url: https://classix.dev/activity-2026-10, title: "Activity, October 2026", date: 2026-10-31}
  - https://etc.blockscout.com/address/0x456C7d9251D56bf437ca003598Ab16F078C9E662
  - https://etc.blockscout.com/address/0x6bC325B09c8BE39FaCe9055f2732A489569f57b0
added: 2026-10-28
dapp:
  kinds: [other]
  contracts:
    - {address: "0x456C7d9251D56bf437ca003598Ab16F078C9E662", label: EtchdRegistry}
    - {address: "0x6bC325B09c8BE39FaCe9055f2732A489569f57b0", label: EtchdVerifier}
relations:
  maintainedBy: [classix]
---

Etchd is a timestamp calendar in the style of OpenTimestamps that anchors to Ethereum Classic. Its [About page](https://etchd.app/about) describes it this way.

> You send a hash. Back comes a standard .ots proof, which an Ethereum Classic node can check on its own.

The calendar folds each submitted hash into a Merkle tree with the others from the same UTC minute, which it calls a tick. The same root commits to records of that minute, among them the newest block of about 35 other chains, gold and currency prices, NIST randomness pulses, Certificate Transparency heads and the headlines of about 80 news outlets. Batches of ticks are anchored in one ETC transaction to the EtchdRegistry contract, and an EtchdVerifier contract lets other contracts on ETC check a proof. Each day's record is published as a downloadable file and pinned on IPFS.

[[classix]] builds Etchd and runs its one calendar. Classix's [October 2026 report](https://classix.dev/activity-2026-10) records the mainnet launch. On 2026-11-30 the site was labelled Alpha.
