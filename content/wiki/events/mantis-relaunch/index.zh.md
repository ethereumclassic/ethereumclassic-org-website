---
title: IOHK 重新推出 Mantis
summary: 2020-12-09，IOHK 发布了 Mantis v3.2.1 和新的 Mantis 钱包，这是三个复兴版本中的最后一个，这些版本为 ETC 试验性地实现了检查点和原型国库。
aliases: [Mantis 复兴]
caption: IOHK 的 Scala 客户端带着检查点和国库回归。
translation: machine
---

[[iohk-mantis]] 于 2020-12-09 10:56 UTC 发布了 v3.2.1，即“Mantis 复兴版本三阶段系列中的第三个，该系列将为 ETC 网络制作国库与检查点版本的原型”（[GitHub](https://github.com/input-output-hk/mantis/releases/tag/v.3.2.1)）。第一阶段版本 v3.0.0 已于 2020-10-22 发布（[GitHub](https://github.com/input-output-hk/mantis/releases/tag/v3.0.0)）。

Niamh Ahern 撰写的 IOHK 文章列出了一个客户端、一个面向主网、Sagano 和 Mordor 的图形界面 [[mantis-wallet-wallet]]、一个水龙头和一个区块浏览器，并引导读者参加一场 Crowdcast 发布活动，其中有“Charles Hoskinson 的主题演讲”。文章介绍了检查点（[[ecip-1097]]），即“一个受信任的权威机构可以选择在哪个区块上发布检查点”，以及原型国库（[[ecip-1098]]）（[IOHK](https://iohk.io/en/blog/posts/2020/12/09/the-new-mantis-bringing-security-and-stability-to-the-ethereum-classic-ecosystem-1/)）。

> 该提案设想将现有挖矿奖励的 80% 分配给矿工，20% 分配给原型国库智能合约。

ECIP-1098 后来被撤回（[[ecip-1098-withdrawn]]）。2025 年，[[chippr-robotics]] 将代码分叉为 [[fukuii]]，其 README 称 IOHK“将 Mantis 构建为 Ethereum Classic 网络的 Scala 客户端，然后放弃了它”（[GitHub](https://github.com/chippr-robotics/fukuii)）。
