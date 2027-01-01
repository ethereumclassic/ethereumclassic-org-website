---
title: Deactivate MESS (Modified Exponential Subjective Scoring)
summary: Switched off MESS (ECBP-1100) in Core-Geth by default at block 19,250,000, the Spiral fork block, after Ethereum's move to proof of stake.
aliases: [ECIP-1110, ECBP-1110]
status: draft
number: 1110
ecipStatus: Active
ecipType: Standards Track
ecipCategory: ECBP
created: 2023-09-17
url: https://ecips.ethereumclassic.org/ECIPs/ecip-1110
sources:
  - {url: https://ecips.ethereumclassic.org/ECIPs/ecip-1110, title: "ECIP-1110: Deactivate MESS"}
  - {url: https://github.com/orgs/ethereumclassic/discussions/522, title: ECIP-1110 discussion}
  - {url: https://ecips.ethereumclassic.org/ECIPs/ecip-1100, title: "ECIP-1100: MESS"}
  - {url: https://github.com/etclabscore/core-geth/releases/tag/v1.12.17, title: Core-Geth v1.12.17}
seeAlso: [spiral, ecip-1109]
relations:
  supersedes: [ecip-1100]
---

[[meowsbits]] wrote ECIP-1110 on 2023-09-17. MESS ([[ecip-1100]]) was added in 2020 as a temporary guard against deep reorganisations, at a time when Ethereum's much larger Ethash hashrate could be pointed at ETC. The ECIP argues that once Ethereum moved to proof of stake in September 2022, ETC held around 85% of the compatible hashrate left, so the cost of keeping a subjective chain-selection rule outweighed the risk it covered.

MESS was deactivated by default at block 19,250,000 on mainnet, together with [[spiral]], and at block 10,400,000 on Mordor. [[core-geth]] v1.12.17 carries the change along with an override flag, `--override.ecbp1100-deactivate`. Core-Geth was the only client that implemented MESS, so no other client needed changes. ECIP-1100 is marked Replaced by this ECIP, which is Active.
