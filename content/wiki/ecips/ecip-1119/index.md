---
title: Treasury Sanctions Compliance Oracle
summary: A draft that would screen every Olympia Treasury payout against international sanctions lists through several competing on-chain oracles before funds are released.
aliases: [ECIP-1119, ECBP-1119]
status: stub
number: 1119
ecipStatus: Draft
ecipType: Standards Track
ecipCategory: ECBP
created: 2026-03-17
url: https://ecips.ethereumclassic.org/ECIPs/ecip-1119
sources:
  - {url: https://ecips.ethereumclassic.org/ECIPs/ecip-1119, title: "ECIP-1119: Treasury Sanctions Compliance Oracle"}
  - {url: https://github.com/orgs/ethereumclassic/discussions/530, title: Olympia ECIPs discussion}
  - {url: https://ethereumclassic.org/blog/2025-12-16-the-etc-fee-market-debate, title: The ETC Fee Market Debate, date: 2026-03-30}
seeAlso: [olympia, ecip-1112, ecip-1117, ecip-1118]
---

[[cody-burns]] created ECIP-1119 on 2026-03-17. It puts a multi-oracle sanctions check in front of every withdrawal from the treasury of [[ecip-1112]], within the futarchy system of [[ecip-1117]] and [[ecip-1118]].

If any oracle flags a recipient, the withdrawal reverts and the funds stay in the treasury. The text names the Chainalysis on-chain sanctions oracle as a baseline and [[trm-labs|TRM Labs]] screening through Chainlink Functions as an additional layer. Market participation stays private through zero-knowledge proofs, and compliance is checked only at withdrawal. The ECIP is a Draft.
