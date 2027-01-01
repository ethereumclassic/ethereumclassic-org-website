---
title: Mining Algorithm Change Process
summary: Draft process for choosing ETC's mining algorithm, with developer review, a 70% miner signal over 100,000 blocks and then a decision.
aliases: [ECIP-1076, ECBP-1076]
status: draft
number: 1076
ecipStatus: Draft
ecipType: Standards Track
ecipCategory: ECBP
created: 2019-11-16
url: https://ecips.ethereumclassic.org/ECIPs/ecip-1076
sources: [https://ecips.ethereumclassic.org/ECIPs/ecip-1076, https://github.com/ethereumclassic/ECIPs/issues/174]
seeAlso: [ecip-1043, ecip-1049, ecip-1070]
---

[[talha-cross]] (@soc1c) opened ECIP-1076 on 2019-11-16 during the 2019 debate over ETC's proof-of-work function. It takes no side and lists four options: keep Ethash as it is, Ethash with a limited DAG ([[ecip-1043]]), Keccak-256 ([[ecip-1049]]) or ProgPoW ([[ecip-1070]]).

The process has three stages. In the tech stage developers move every proposal without technical objections to Last Call. In the miner stage miners signal for one of those proposals in their blocks, and the stage ends once more than 70% of the last 100,000 blocks signal for the same one. The winning proposal then goes forward for activation. The ECIP remains a Draft and the signalling was never run.
