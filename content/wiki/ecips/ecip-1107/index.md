---
title: WIP Proof of Work Transition Process Testing
summary: A work-in-progress ETC Cooperative plan to test switching ETC mining between Etchash and Keccak-256 on a forked copy of mainnet.
aliases: [ECIP-1107]
status: stub
number: 1107
ecipStatus: Draft
ecipType: Informational
created: 2022-02-27
url: https://ecips.ethereumclassic.org/ECIPs/ecip-1107
sources:
  - {url: https://ecips.ethereumclassic.org/ECIPs/ecip-1107, title: "ECIP-1107: WIP Proof of Work Transition Process Testing"}
  - {url: https://github.com/ethereumclassic/ECIPs/discussions/444, title: ECIP-1107 discussion}
  - {url: https://github.com/ethereumclassic/ECIPs/issues/434, title: Core Dev Call 18}
seeAlso: [ecip-1049, etc-cooperative]
---

[[antoine-toulme]] opened ECIP-1107 on 2022-02-27, following [Core Dev Call 18](https://github.com/ethereumclassic/ECIPs/issues/434), where the move to Keccak-256 in [[ecip-1049]] was on the agenda. The draft asks for a test network that copies mainnet account state at a chosen block, runs under its own chain id, and can switch its proof-of-work algorithm from Etchash to Keccak-256 and back. One stated aim is to check how quickly difficulty adjusts after a switch.

Every section after the abstract is still marked work in progress, and the ECIP has stayed a Draft. Discussion is in [ECIPs discussion 444](https://github.com/ethereumclassic/ECIPs/discussions/444).
