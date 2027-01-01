---
title: Olympia L-Curve Smoothing for Long-Term Network Security
summary: An optional Olympia mechanism that would spread a governance-chosen share of treasury base-fee revenue over a future window on an L-curve, for steadier miner payouts.
aliases: [ECIP-1115]
status: stub
number: 1115
ecipStatus: Draft
ecipType: Meta
created: 2025-11-15
url: https://ecips.ethereumclassic.org/ECIPs/ecip-1115
sources:
  - {url: https://ecips.ethereumclassic.org/ECIPs/ecip-1115, title: "ECIP-1115: Olympia L-Curve Smoothing for Long-Term Network Security"}
  - {url: https://github.com/orgs/ethereumclassic/discussions/530, title: Olympia ECIPs discussion}
  - {url: https://ethereumclassic.org/blog/2025-12-16-the-etc-fee-market-debate, title: The ETC Fee Market Debate, date: 2026-03-30}
seeAlso: [olympia, ecip-1111, ecip-1116, ecip-1120]
---

[[cody-burns]] and [[chris-mercer]] created ECIP-1115 on 2025-11-15. It acts only after the base fee has reached the treasury under [[ecip-1111]] and [[ecip-1112]], and changes no consensus or EIP-1559 rules.

Smoothing stays off unless an Olympia Improvement Proposal turns it on. The window length, the weighting function, the share of revenue and the miner distribution policy are all set the same way. Payouts run through the Governor, timelock and executor of [[ecip-1113]] as ordinary treasury withdrawals under [[ecip-1114]]. The ECIP is a Draft.
