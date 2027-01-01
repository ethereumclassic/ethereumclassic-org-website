---
title: Futarchy DAO Governance
summary: A draft futarchy system for the ETC treasury, where holders pick welfare metrics and conditional prediction markets decide which funding proposals pass.
aliases: [ECIP-1117, ECBP-1117]
status: draft
number: 1117
ecipStatus: Draft
ecipType: Standards Track
ecipCategory: ECBP
created: 2026-03-17
url: https://ecips.ethereumclassic.org/ECIPs/ecip-1117
sources:
  - {url: https://ecips.ethereumclassic.org/ECIPs/ecip-1117, title: "ECIP-1117: Futarchy DAO Governance"}
  - {url: https://github.com/orgs/ethereumclassic/discussions/530, title: Olympia ECIPs discussion}
  - {url: https://ethereumclassic.org/blog/2025-12-16-the-etc-fee-market-debate, title: The ETC Fee Market Debate, date: 2026-03-30}
seeAlso: [olympia, ecip-1112, ecip-1118, ecip-1119]
---

[[cody-burns]] created ECIP-1117 on 2026-03-17. It applies Robin Hanson's futarchy idea, which the ECIP sums up as "vote values, but bet beliefs". ETC holders vote on the metrics that define protocol welfare, and traders take positions in conditional outcome tokens for each proposal. A proposal executes automatically when the markets predict a positive effect above set thresholds.

The design draws on the Gnosis Conditional Token Framework for market mechanics, MACI for resistance to collusion, and Nightmarket for zero-knowledge encrypted positions. Market infrastructure would be paid from the treasury of [[ecip-1112]] rather than from trading fees, with the details in [[ecip-1118]]. The ECIP is a Draft.
