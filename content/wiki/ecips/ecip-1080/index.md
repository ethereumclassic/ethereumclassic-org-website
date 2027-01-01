---
title: SELFBALANCE opcode
summary: Withdrawn 2020 proposal to add SELFBALANCE (0x47, 5 gas) to ETC on its own, without the EIP-1884 repricings it came with on Ethereum.
aliases: [ECIP-1080]
status: stub
number: 1080
ecipStatus: Withdrawn
ecipType: Standards Track
ecipCategory: Core
created: 2020-01-19
url: https://ecips.ethereumclassic.org/ECIPs/ecip-1080
sources: [https://ecips.ethereumclassic.org/ECIPs/ecip-1080, https://github.com/ethereumclassic/ECIPs/issues/266, https://eips.ethereum.org/EIPS/eip-1884]
seeAlso: [ecip-1078, ecip-1079, ecip-1088]
---

Bob Summerwill ([[bob-summerwill]]) wrote ECIP-1080 on 2020-01-19. SELFBALANCE pushes the balance of the executing contract onto the stack at a cost of 5 gas. On Ethereum it arrived inside EIP-1884, which the 2019-11-27 ETC core developers call left out of Aztlán because its repricings broke deployed contracts, and SELFBALANCE was dropped with it.

The opcode was meant to ship in Phoenix through [[ecip-1078]] or [[ecip-1079]]. ETC instead adopted the full Istanbul set, EIP-1884 included, in Phoenix ([[ecip-1088]]), which brought SELFBALANCE in, and this standalone ECIP was withdrawn.
