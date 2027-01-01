---
title: "矿工常见问题"
summary: "面向希望挖矿 Ethereum Classic 工作量证明区块链的读者的常见问题。"
translation: machine
---

> 在这里找不到你的问题的答案？可以去 ETC 社区 [Discord](/channels/) 服务器提问。ETC Discord 的 `#trading` 频道可能会让你感兴趣。

你是矿工，或者想了解如何挖 ETC？这一页就是为你准备的。

## 挖 ETC 需要什么硬件？ {#what-hardware-do-i-need-to-mine-etc}

可用于挖 Ethereum Classic 的硬件主要有 GPU 和 ASIC 两大类，每一类都有很多选择。关于如何选择，可以在[挖矿硬件](/mining-hardware-guide/)版块找到一份简短指南。

## 可以用什么软件挖 ETC？ {#what-software-can-i-use-to-mine-etc}

根据你的操作系统，有多种选择。请查看 [挖矿软件](/mining-software/) 找到适合你的工具。你也可以在网上搜索“How to mine Ethereum Classic”（如何挖 Ethereum Classic），找到视频教程。

## 我以前挖 ETH，改挖 ETC 需要做什么？ {#switching-from-mining-eth}

Ethereum 已在 2022-09-15 的合并（The Merge）中停止工作量证明挖矿。ETC 使用 Etchash，这是 Ethash 的一个版本，纪元长度翻倍（ECIP-1099，自区块 11,700,000 起生效），因此原来的 GPU 和 ASIC 都能继续使用，改挖只需把矿机指向支持 ETC 的矿池。

## 什么是矿池？ {#what-is-a-mining-pool}

Ethereum Classic 的算力很高，小型个人矿工单靠自己挖出区块的可能性非常低。因此，除非你有大规模的挖矿业务，个人矿工通常会加入矿池，按自己贡献的算力比例获得金额较小但更稳定的收益。

## 哪些矿池支持 ETC？ {#which-mining-pools-support-etc}

支持 Ethereum Classic 的矿池列表可以在 [矿池](/mining-pools/) 部分找到，各矿池规模的数据可以在 [网络监控](/network-monitors/) 部分查看。

## 哪个矿池最好？ {#which-mining-pool-is-best}

选择费率低、规模又足够大、能比较稳定地出块的矿池。不一定要加入最大的矿池，因为把算力分散到不同矿池有助于保持 Ethereum Classic 的去中心化。

## 挖 ETC 能赚钱吗？ {#is-it-profitable-to-mine-etc}

目前 ETC 的大部分算力来自 Etchash ASIC，它们的挖矿效率远高于 GPU。挖矿能否赚钱取决于硬件的能效和规模，最关键的是你的电费。

有些用户会选择亏本挖矿，因为这样可以获得没有任何来源记录的“全新” ETC 用于交易。

::see-also{ids="is-etchash-asic-resistant ecip-1099"}

## Ethereum Classic 使用什么挖矿算法？ {#which-mining-algorithm}

Ethereum Classic 使用 [Etchash](https://github.com/eth-classic/etchash) 挖矿算法。它是 Ethereum 的 Ethash 的一个版本，将 epoch 长度加倍，使 DAG 的增长速度减半（[ECIP-1099](https://ecips.ethereumclassic.org/ECIPs/ecip-1099)，自 2020-11-28 在区块 11,700,000 的 Thanos 升级起生效）。过去用于挖合并前 ETH 的硬件也可以挖 ETC。

## Ethereum Classic 的区块奖励是多少？ {#what-is-the-block-reward}

矿工收入的主要来源是 ECIP-1017 规定的固定基础奖励。奖励每 5,000,000 个区块下降 20%，类似于 Bitcoin 的减半。自 2026-07-22 的区块 25,000,001 起，每个区块的奖励为 1.6384 ETC。

矿工在计算收益时还应考虑另外 3 个收入来源，它们在很大程度上取决于网络的使用情况：

- 交易手续费
- 叔块率
- MEV（矿工可提取价值）

## Ethereum Classic 的挖矿算法抗 ASIC 吗？ {#is-etchash-asic-resistant}

Ethash 最初被设计为内存密集型算法，目的是让 ASIC（例如为 Bitcoin 的 SHA256 算法设计的芯片）无法发挥作用。

随着时间推移，人们意识到[根本不存在抗 ASIC 这回事](https://bobsummerwill.com/2020/02/02/asic-resistance-is-a-myth/)。任何挖矿算法只要有利可图，最终都会激励芯片设计者针对该算法进行优化，Ethash 也是如此（Etchash 继承了这一点）。

如今已有多家厂商销售 Etchash ASIC。[[bitmain|Bitmain]] 的 Antminer E9 系列于 2022 年 7 月上市，[[jasminer|Jasminer]] 则生产 X4 和 X16 系列。在相同算力下，它们的功耗低于 GPU。

::see-also{ids="ecip-1099 is-it-profitable-to-mine-etc"}

## ETC 的区块奖励有多少比例归矿工？ {#how-much-reward-goes-to-miners}

100%。许多其他项目会把一定比例的区块奖励划入中心化的金库系统，ETC 在这方面则保持完全中立。2021 年，一项类似的[金库提案](https://etccooperative.org/posts/2021-09-20-withdraws-support-for-ecip-1098)被 ETC 社区否决。

::see-also{ids="ecip-1098 ecip-1017"}

## Ethereum Classic 要把挖矿算法改成 SHA3 吗？ {#is-etc-switching-to-sha3}

不会。ECIP-1049 是 2019 年提出的、把 ETC 挖矿算法改为 Keccak-256（SHA3）的提案，现已撤回。

在 Ethereum 转向权益证明之前，社区一直在讨论 ETC 是否应改用 SHA3，部分原因是为了抵御“洪水”，即合并之后可能被用来对这条链发动 51% 攻击的闲置算力。

合并之后，ETC 非但没有遭到攻击，反而成了 Ethash 系列挖矿算法中的“顶级掠食者”，对它发动 51% 攻击变得困难得多。改用一套全新的 SHA3 算法会牺牲这一安全地位，目前已不再有人积极讨论此事。

::see-also{ids="ecip-1049"}

## ETC 将来会转向权益证明吗？ {#will-etc-switch-to-proof-of-stake}

从技术上讲，Ethereum Classic 的任何改动都是可能的，但转向权益证明在现实中站不住脚，因为社区已经形成共识，认为工作量证明在抗审查方面更胜一筹。任何在 Ethereum Classic 上引入权益证明的提案一开始就会遭到嘲笑，如果强行写入客户端代码，就会导致链分裂，形成两条链。无论发生什么，总会有一个继续使用工作量证明的 Ethereum Classic 版本，所以实施 PoS 的尝试基本是徒劳的。

你可以在[工作量证明](/why-proof-of-work/)板块了解更多。

## 什么是叔块？ {#what-is-an-uncle}

多个矿工竞相向区块链提交区块，总会有矿工在竞争中落败。区块链会引用这些落败的区块，让区块链更加安全。这些为区块链安全做出贡献的落败区块被称为_叔块_。这个名称源于区块都有前一个_父_区块。落败的区块不是父区块，但仍与父区块有关联，就像叔叔一样。

- [Ethereum 全解析：叔块](https://youtu.be/iIhxtuIhT_g)
