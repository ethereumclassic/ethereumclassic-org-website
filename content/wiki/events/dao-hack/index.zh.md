---
title: "The DAO 被掏空"
caption: "一个重入漏洞让约 360 万 ETH（以及 ETC）流出 The DAO。"
summary: 一个重入漏洞让攻击者将约 360 万 ETH 从 The DAO 转入一个子 DAO。
aliases: [The DAO 黑客事件]
location: 线上
translation: machine
---

2016-06-17，从区块 1718497 开始，一名攻击者从 The DAO 的拆分函数内部递归调用该函数，在每笔交易中多次重复提取 ether。约 360 万 ETH（大约是 The DAO 中 ether 的三分之一）转入了位于 `0x304a554a310c7e546dfe434669c62820b7d83490` 的一个子 DAO（[Wikipedia](https://en.wikipedia.org/wiki/The_DAO)）。

子 DAO 的规则将这笔资金锁定约 27 天。Ethereum Foundation 当天发文提议通过软分叉阻止提款，并强调“不做任何回滚”（[Ethereum Foundation](https://blog.ethereum.org/2016/06/17/critical-update-re-dao-vulnerability)）。一个拒绝服务缺陷使软分叉告吹，基金会转而发布了硬分叉，即 2016-07-20 在区块 1,920,000 的 [[dao-fork]]。未采纳它的链作为 Ethereum Classic 延续下来。
