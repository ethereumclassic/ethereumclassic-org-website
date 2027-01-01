---
title: Monetary policy rounding specification
summary: Fixes how clients round ECIP-1017 block and uncle rewards from Era 2 on, so that every client pays the same amount and the chain does not split.
aliases: [ECIP-1039]
status: stub
number: 1039
ecipStatus: Final
ecipType: Standards Track
ecipCategory: Core
created: 2017-11-14
url: https://ecips.ethereumclassic.org/ECIPs/ecip-1039
sources: [https://ecips.ethereumclassic.org/ECIPs/ecip-1039, https://ecips.ethereumclassic.org/ECIPs/ecip-1017, https://github.com/ethereumproject/go-ethereum/issues/352, https://github.com/paritytech/parity/issues/6523]
seeAlso: [ecip-1017, gotham]
---

meowsbits of ETCDEV wrote ECIP-1039 in November 2017, after client teams found that the [[ecip-1017]] monetary policy text could be read in more than one way ([go-ethereum issue 352](https://github.com/ethereumproject/go-ethereum/issues/352), [Parity issue 6523](https://github.com/paritytech/parity/issues/6523)).

The rules round the era block reward down once, as `eraBlockReward * 4^era / 5^era`, instead of rounding after every era. Uncle inclusion rewards are 1/32 of the already rounded winner reward, rounded per uncle. The text shows that iterative rounding would first differ in era 22.

It applies from Era 2, which began at block 5,000,000 with the [[gotham]] upgrade on 2017-12-11. Its status is Final.
