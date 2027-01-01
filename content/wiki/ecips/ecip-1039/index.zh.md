---
title: 货币政策取整规范
summary: 规定客户端从第 2 纪元起如何对 ECIP-1017 的区块奖励和叔块奖励取整，使所有客户端支付相同的金额，链不会分裂。
translation: machine
---

客户端团队发现 [[ecip-1017]] 的货币政策文本可以有不止一种理解（[go-ethereum issue 352](https://github.com/ethereumproject/go-ethereum/issues/352)、[Parity issue 6523](https://github.com/paritytech/parity/issues/6523)）之后，ETCDEV 的 meowsbits 于 2017 年 11 月撰写了 ECIP-1039。

按照规则，纪元区块奖励按 `eraBlockReward * 4^era / 5^era` 计算，只向下取整一次，而不是在每个纪元之后都取整。叔块收录奖励是已取整的出块者奖励的 1/32，按每个叔块分别取整。文中指出，逐次取整最早会在第 22 纪元产生差异。

它从第 2 纪元起适用，该纪元于 2017-12-11 随 [[gotham]] 升级在区块 5,000,000 开始。其状态为 Final。
