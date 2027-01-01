---
title: ETC Rejects ProgPoW
summary: A core developers call on 2019-11-21 reached rough consensus to reject ECIP-1070 ProgPoW, while the Keccak-256 proposal ECIP-1049 was left without a conclusion.
status: draft
kind: governance
chain: etc
date: 2019-11-21
time: 13:00
caption: Core devs reject ProgPoW and leave Keccak open.
sources:
  - {url: https://github.com/ethereumclassic/ECIPs/issues/174, title: "Core Devs Call: Mining Algorithm Upgrade", date: 2019-11-07}
  - {url: https://github.com/ethereumclassic/ECIPs/pull/193, title: Update ECIP-1070 Status to Rejected, date: 2019-11-21}
  - {url: https://eng.ambcrypto.com/ethereum-classic-rejects-progpow-while-sha-3-gains-majority-support/, title: "Ethereum Classic rejects ProgPoW, while SHA-3 gains support", date: 2019-11-22}
seeAlso: [ecip-1070, ecip-1049, ecip-1043, yaz-khoury, wei-tang, antminer-e3, ecip-1049-withdrawn]
---

The call met on the ETC Discord at 13:00 UTC on 2019-11-21 to weigh three options, [[ecip-1049]] (SHA-3), [[ecip-1070]] (ProgPoW) and keeping Ethash. In the notes [[yaz-khoury]] said "we should send a clear signal to ETH and reject it". Greg said "upstream clients have it, so we should consider it at least", Alex said ProgPoW "has to be continously tweaked, enormouse security hole", and [[wei-tang|Wei]] asked for "an open process to allow it in future". The outcome was "rough consensus to reject it but open to put it back in draft if someone champions it". On Keccak-256 the notes record "no conclusion yet" ([issue 174](https://github.com/ethereumclassic/ECIPs/issues/174)).

Khoury's pull request marking ECIP-1070 Rejected was merged the same day at 17:13 UTC ([PR 193](https://github.com/ethereumclassic/ECIPs/pull/193)). AMBCrypto cited an earlier blog post in which [[bob-summerwill]] raised "potential future lawsuits", since the anonymous developers behind IfDefElse would not sign contributor licence agreements. Terry Culver, CEO of [[etc-labs]], told AMBCrypto by email that "ETC is not considering changing the mining algorithm" ([AMBCrypto](https://eng.ambcrypto.com/ethereum-classic-rejects-progpow-while-sha-3-gains-majority-support/)).
