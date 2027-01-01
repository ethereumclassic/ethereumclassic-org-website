---
title: "纠正 Binance 关于 Ethereum Classic 的文章"
translation: machine
---

![](./1.png)

交易所 Binance 有一篇关于 Ethereum Classic 的文章，标题和标签是“Ethereum Classic (ETC), A Next-Generation Smart Contract And Decentralized Application Platform”（Ethereum Classic (ETC)，新一代智能合约和去中心化应用平台），链接如下：

https://www.binance.com/en/research/projects/ethereum-classic

这篇文章先用要点列出了 ETC 的概况，随后分为 5 个部分。

令我们欣慰的是，文章的大部分内容都经过了认真研究，但有些地方存在错误或常见误解，我们希望加以澄清。

在下面几节中，我们将逐一查看 Binance 的表述，提出修正后的说法，并附上每处修正的理由。

## 部分：要点摘要

**Binance 原文：**

- Ethereum Classic 是一个支持智能合约的去中心化网络。它由 Vitalik Buterin 于 2013 年创建。2016 年 DAO 遭黑客攻击后，Ethereum 社区的一些成员反对通过硬分叉回滚交易（并把资金退还给 DAO 参与者），由此导致 Ethereum 与 Ethereum Classic 分裂。
- Ethereum Classic 在区块 1,920,000（2016 年 7 月 20 日）从 Ethereum 分离出来，以保留网络的原始版本，强化了区块链不可篡改这一核心特性。自 2015 年 ICO 以来，Ethereum 一直依赖工作量证明 (PoW)；Ethereum Classic 与之共享早期历史，其第一个（共同的）区块于 2015 年 7 月被挖出。
- 与 Ethereum 一样，该网络由一种名为 ether (classic) 的加密货币驱动。它由一个开源、全球去中心化的计算基础设施构成，执行被称为智能合约的程序。
- 同样，Ethereum Classic 基于账户模型记录状态变化。它依赖以太坊虚拟机 (EVM)，有两类地址：外部账户地址 (EOA) 和部署在 EVM 上的合约地址。
- 截至 2020 年 3 月，Ethereum Classic 的算力远低于 Ethereum，链上活跃度也不及 Ethereum。随着 Ethereum 计划放弃工作量证明（通过 ETH 2.0 引入 PoS），Ethereum Classic 计划作为 Ethereum 不可篡改的工作量证明版本继续存在。

**我们的修正：**

- Ethereum Classic 是一个支持智能合约的去中心化网络。它由 Vitalik Buterin 于 2013 年创建。2016 年 DAO 遭黑客攻击后，Ethereum 社区的一些成员反对通过硬分叉回滚交易（并把资金退还给 DAO 参与者），由此导致 Ethereum 与 Ethereum Classic 分裂。
- Ethereum (ETH) 在区块 1,920,000（2016 年 7 月 20 日）从 Ethereum Classic (ETC) 分离出来，以把资金退还给原所有者，而 ETC 决定保留网络的原始版本，强化了区块链不可篡改这一核心特性。自 2015 年上线以来，Ethereum Classic 一直依赖工作量证明 (PoW)，而 Ethereum 已迁移到权益证明 (POS)；ETC 和 ETH 共享早期历史，它们第一个（共同的）区块于 2015 年 7 月被挖出。
- 与 Ethereum 一样，该网络由一种名为 ether (classic) 的加密货币驱动。它由一个开源、全球去中心化的计算基础设施构成，执行被称为智能合约的程序。
- 同样，Ethereum Classic 基于账户模型记录状态变化。它依赖以太坊虚拟机 (EVM)，有两类地址：外部账户地址 (EOA) 和部署在 EVM 上的合约地址。
- 截至 2024 年 3 月，Ethereum 迁移到 POS 之后，Ethereum Classic 的算力增长了 10 倍，而链上活跃度一直低于 Ethereum。

**理由：**

Binance 在本节的第一个要点是正确的。

我们修改了第二个要点，说明是 Ethereum 从 Ethereum Classic 分离出去，而不是反过来。

ETC 是原始的、未被篡改的区块链，其账户和智能合约自始至今都未被改动，不可篡改。通过手动修改账户和余额而脱离或分裂出主网的，是 Ethereum。

我们还把 ICO 一词换成了“上线”，因为 ETH 和 ETC 并没有做过 ICO，最初统一的系统就像任何网络启动那样，只是运行了一些初始节点而上线的。

混淆之处在于，Vitalik Buterin 确实在前一年进行过众筹来资助 Ethereum 的开发，但那并不是 ICO，因为 ICO 是在 2017 年才出现并在业内广泛使用的，而促成 ICO 的恰恰是 Ethereum 区块链及其 ERC-20 代币标准。

ETC 至今仍是一条工作量证明 (POW) 区块链，并将在可预见的未来继续保持。Ethereum 则迁移到了权益证明 (POS)，安全性明显更低。

截至 2024 年 3 月，Ethereum 迁移到 POS 之后，Ethereum Classic 的算力增长了 10 倍，而链上活跃度一直低于 Ethereum。

## 部分：1. 什么是 Ethereum Classic (ETC)？

**Binance 原文：**

自 2016 年分叉以来，Ethereum Classic 与 Ethereum 有许多相似之处：

- Ethereum Classic 是一个开源、全球去中心化的计算基础设施，执行被称为智能合约的程序。
- Ethereum Classic 的供应是预挖的（7200 万）。在这些预挖的 ether 中，有 6000 万在 2015 年的首次代币发行中售出。
- 它的 PoW 算法是 Ethash，该算法最初的设计目的是防止 ASIC 挖矿。目标出块时间约为 15 秒（最大区块大小为 1,500,000 gas）。挖矿奖励按每块 4 ETC 的固定数额发放（Ethereum 为 2 ETH），但未来将减少到 3.2 ETC（在区块 10,000,000）。
- Ethereum Classic 是（准）图灵完备的，但每笔交易都需要 gas，其价格根据实时带宽使用情况波动。因此，交易手续费取决于存储需求、带宽使用和计算复杂度。gas 用于防止程序无限执行；它引入了一个执行终止器，等于为一笔交易设定的最高手续费。

**我们的修正：**

自 2016 年分叉以来，Ethereum Classic 与 Ethereum 有一些相似之处，但自 Ethereum 的“合并”以来，某些方面已大不相同：

- Ethereum 和 Ethereum Classic 都是开源、全球去中心化的计算基础设施，执行被称为智能合约的程序。
- 由于两者原本是同一个网络，Ethereum 和 Ethereum Classic 的供应都是预挖的，数量都是 7200 万 ETH 和 ETC。在两个网络的这些预挖 ether 中，有 6000 万在 2014 年的众筹中售出。
- ETC 的 PoW 算法是 ETCHash，该算法最初的设计目的是防止 ASIC 挖矿。目标出块时间约为 13 秒（默认区块大小为 8,000,000 gas）。Ethereum 的共识机制于 2022 年 9 月 15 日从 POW 改为 POS。
- ETC 的挖矿奖励按每块 2.56 ETC 的固定数额发放，但每 500 万个区块减少 20%。
- Ethereum Classic 是（准）图灵完备的，但每笔交易都需要 gas，其价格根据实时带宽使用情况波动。因此，交易手续费取决于区块空间需求、带宽使用和计算复杂度。gas 用于防止程序无限执行和垃圾交易；它引入了一个执行终止器，等于为一笔交易设定的最高手续费。

**理由：**

自 2016 年分叉以来，Ethereum 和 Ethereum Classic 都是 EVM 链，因此非常相似，但自从迁移到 POS 之后，ETH 在某些方面已大不相同。

ETH 和 ETC 的预挖量相同，都是 7200 万，因为两条链起初是同一条链。

Ethereum 和 ETC 是在 2014 年进行了众筹，而不是在 2015 年进行 ICO。随后在 2015 年网络上线时，60,000,000 个 ether 被分配给了众筹投资者。

ETC 的挖矿算法已改为 ETCHash，它对原来的 Ethash 做了一些小改动，使其独一无二，并保护 ETC 免受 51% 攻击。

ETC 的目标出块时间是 13 秒，而不是 15 秒。

ETC 的 GAS 上限目前默认设置为 8,000,000，而不是 1,500,000。

ETH 的共识机制于 2022 年 9 月 15 日从 POW 改为 POS。

ETC 的区块奖励是每块 2.56 ETC，但大约每 2 年减少 20%。

在 ETH 和 ETC 中，gas 都用于防止程序无限执行和垃圾交易。

## 部分：2. Ethereum Classic 的核心特性

本节所解释的技术细节对 Ethereum Classic 来说是正确的，因为 Ethereum 和 Ethereum Classic 拥有相同的机制设计，即 EVM 格式。

不过，Ethereum 已迁移到权益证明，这一点应当补充到 Binance 关于 ETC 的文章中。

“These core features are similar to Ethereum. Click here to read the full report about Ethereum”（这些核心特性与 Ethereum 相似，点击此处阅读关于 Ethereum 的完整报告）这一句或许应当删除。

除此之外，本节一切无误！

## 部分：3. 经济模型与供应分配

**Binance 原文：**

Ethereum Classic 的经济模型完全依赖工作量证明，始于 2015 年最初的 ICO。

Ethereum 的 ICO 于 2015 年上半年进行，发售 6000 万 ether（以 BTC 募集）。

区块挖矿基于 Ethash 函数，该函数本身依赖 Keccak。Ethash 的设计目的是凭借内存难度等特性阻止 ASIC 参与。然而，它已被绕过，几年来区块大多由 ASIC 设备挖出。

与 Ethereum 不同，Ethereum Classic 的总供应量有上限，通胀率随时间递减。其最大总供应量约为 2.1 亿至 2.3 亿 ETC。

**我们的修正：**

Ethereum Classic 的经济模型完全依赖工作量证明，始于 2015 年最初的上线。

在两者还是同一条链时，Ethereum 和 Ethereum Classic 于 2015 年上线，其中包括 7200 万 ETH 和 ETC 的预挖，其中 6000 万归属于在前一年参与众筹活动的投资者。

区块挖矿基于 ETCHash 函数，该函数本身依赖 Keccak。ETCHash 的设计目的是凭借内存难度等特性阻止 ASIC 参与。然而，它已被绕过，几年来区块大多由 ASIC 设备挖出。

与 Ethereum 不同，Ethereum Classic 的总供应量有上限，通胀率每两年或每 500 万个区块下降 20%。其最大总供应量约为 210,700,000 ETC。

**理由：**

ETH 和 ETC 并没有做 ICO，它们在 2014 年进行了众筹，网络于 2015 年上线。上线时包含了对应最初众筹活动的 6000 万 ETH 和 ETC。

ETC 自 2020 年 11 月起使用 ETCHash 挖矿算法。

ETC 的通胀率将每 500 万个区块下降 20%。其最大总供应量约为 210,700,000 ETC。

## 部分：4. 项目团队

![](./2.png)

Ethereum Classic 的项目团队现在是 ETC Cooperative。文中对其职能的描述是正确的。

ETC Cooperative 团队的介绍见以下链接：

https://etccooperative.org/people 

## 部分：5. 其他资源与参考资料

包含参考资料的这一节可以保持不变，因为本文提出的所有修改所依据的信息，都可以在 https://ethereumclassic.org 网站上找到。

---

**感谢阅读本文！**

想了解更多关于 ETC 的信息，请访问：https://ethereumclassic.org
