---
title: Fallback Complete Difficulty Bomb Diffusion
summary: A 2017 fallback draft to remove the difficulty bomb at block 5,452,163 if an extension of ECIP-1010 failed. ECIP-1041 removed it at 5,900,000 instead.
aliases: [ECIP-1036]
status: stub
number: 1036
ecipStatus: Draft
ecipType: Standards Track
ecipCategory: Core
created: 2017-09-06
url: https://ecips.ethereumclassic.org/ECIPs/ecip-1036
sources:
  - {url: https://ecips.ethereumclassic.org/ECIPs/ecip-1036, title: ECIP-1036 Fallback Complete Difficulty Bomb Diffusion}
  - {url: https://github.com/ethereumproject/ECIPs/issues/63, title: Extension of ECIP-1010 discussion}
  - {url: https://ecips.ethereumclassic.org/ECIPs/ecip-1041, title: ECIP-1041 Remove Difficulty Bomb}
seeAlso: [ecip-1010, ecip-1041, defuse-difficulty-bomb, wei-tang]
---

[[wei-tang]] wrote ECIP-1036 on 2017-09-06, while the community debated extending the [[ecip-1010]] pause. If that extension was rejected, the difficulty formula would drop the exponential term at block 5,452,163, a number picked so it would not clash with other fork blocks. The fallback was never needed. [[ecip-1041]] removed the bomb at block 5,900,000 on 2018-05-29 in the [[defuse-difficulty-bomb]] fork, and ECIP-1036 remains a Draft.
