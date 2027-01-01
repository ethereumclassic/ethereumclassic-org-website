---
title: "Ethereum Classic 是原链"
translation: machine
---

---
**你可以在这里收听或观看本文的视频：**

::video{provider=youtube id=HksfzNs48uo}

---

## 历史：Ethereum 如何从 Ethereum Classic 分裂出去

![Ethereum 是 Ethereum Classic 的分叉。](./etc-course-eth-split-banner.png)

正如我们在上一课中所讲，Ethereum（ETH）采用了 Bitcoin 的基础技术，即通过基于工作量证明的中本聪共识来更新的分布式账本，并在此基础上为网络加入了可编程性。

由于业界长期以来被误导，这听起来可能有违直觉，但 Ethereum Classic（ETC）其实才是 Vitalik Buterin 创立的原始、真正的 Ethereum 网络。

之所以如此，是因为今天我们所知的 ETH 网络源自 2016 年 7 月 20 日发生的一次链分裂。起因是 Ethereum 网络引入了一次硬分叉，制造了一个非常规的网络状态，以回滚那些利用名为“TheDAO”的智能合约编程漏洞的交易。

事情的经过是，当时的社区决定没收黑客的资金，并归还给原所有者。这次干预发生在区块 1,920,000。

大约 95% 的 Ethereum 社区接受了这一非常规的网络更改，但 5% 继续使用未经改动的 Ethereum 网络，这条链后来被称为 Ethereum Classic。

通过执行分叉和没收资金，Ethereum 打破了其原有的不可篡改精神。正是在这时，Ethereum Classic 决定通过延续原始、未被篡改的 Ethereum 链，坚持“Code Is Law”的精神。

ETC 至今仍是同一段未曾中断的交易历史，并将永远延续下去。

此外，与其“社会共识”理念一致，Ethereum 于 2022 年 9 月转向了权益证明这一较差的共识设计，并且没有固定的货币政策。

Ethereum Classic 将继续采用基于工作量证明的中本聪共识，这是计算机科学中已知最安全的共识机制，同时保持固定的货币政策，以保证其加密货币的稳健。

因此，正如我们将在本课中看到的，Ethereum Classic 是 Bitcoin 的理念加上 Ethereum 的技术。

## Ethereum 从 Ethereum Classic 分裂的图解

![ETH 分叉的分步说明。](./etc-course-eth-split.png)

Ethereum Classic 和 Ethereum 在 2015 年创立时是同一条区块链。随后在 2016 年 7 月 20 日，于区块 1,920,000，Ethereum 通过非常规的状态更改实施了资金回滚，从而从 Ethereum Classic 分裂出去。

如今，ETC 是拥有未中断交易历史的原链，运行工作量证明共识机制，拥有固定的货币政策和 Code Is Law 理念。ETH 则奉行社会共识理念，没有货币政策，其历史已被改动且随时可能再被改动，运行的是权益证明共识机制。

## Ethereum Classic 的设计

![ETC](./etc-course-etc-logo.png)

如上所述，Ethereum Classic 使用与 Bitcoin 相同的基础技术，但增加了可编程性。

Ethereum Classic 的账本与 Bitcoin 账本一样存储账户和余额，但它还加入了称为智能合约的软件程序，这些程序一旦发送到网络上就变得去中心化。

为此，Ethereum Classic 有 6 个主要组成部分：

1. 以太坊虚拟机（EVM）
2. 编程语言
3. 状态转换
4. gas 系统
5. ETChash 挖矿算法
6. 固定的货币政策

## 1. 以太坊虚拟机（EVM）

EVM 是一个行为类似计算机的软件组件。作为节点软件的一部分，它在网络中所有机器上被复制，因此是一个去中心化的虚拟机。

它的工作方式是拥有 120 多个计算操作码（简称 opcode），这些操作码合在一起提供了近乎完整的可计算性。

由于节点软件客户端可以安装在各种运行不同操作系统的计算机上，EVM 让节点既能在本地机器的本地环境中运行，同时又能以统一兼容的计算标准与全球区块链节点网络交互。

这确保了在 Ethereum Classic 的安全环境中，以统一的方式运行网络和执行智能合约。

## 2. 编程语言

要让软件程序被发送到网络、存储在网络中并由网络及其 EVM 执行，就需要兼容且适配区块链环境的编程语言。

Solidity 是专为以太坊虚拟机编写程序而创建的编程语言之一。时至今日，它仍是在 Ethereum 和 Ethereum Classic 上构建 DApp（去中心化应用）最流行的语言。

它的语法与全球众多开发者广泛使用的 JavaScript 相似，但经过了调整，能够在去中心化的点对点环境中运行。

## 3. 状态转换

状态转换是 Ethereum Classic 采用的一种计算模型，让 EVM 能够接收输入、执行程序并产生新的状态输出。这一过程按区块进行。

相比之下，Bitcoin 没有状态转换，其账户余额是通过轧差所有指向该账户的交易历史计算得出的。

Ethereum Classic 中的状态转换模仿了普通计算机的计算模型，让网络中所有参与节点表现得像一台机器，即一台全球计算机。

## 4. gas 系统

在 EVM 上运行的 120 多个操作码，每个都有以 gas 为单位的特定执行成本。用户发送交易时，需要为相应的 gas 付费，矿工才会执行这些交易。

这笔费用既是对矿工的补偿，也为每笔交易设定了成本，从而大幅减少垃圾交易。

gas 系统还对 ETC 矿工解决特定执行所需的计算周期设定了上限。如果达到上限仍无结果，矿工必须停止并将资金退还给用户。这解决了所谓的停机问题，也就是机器在尝试完成某项计算时陷入卡死的情况。

## 5. ETChash 挖矿算法

ETChash 挖矿算法是 Ethereum Classic 的独特功能之一。

由于 Ethereum 当时使用的是 ETHash 算法，Ethereum Classic 必须让自己的挖矿方式有所区别，以防御来自 Ethereum 算力基础的 51% 攻击。ETChash 由此诞生。

ETChash 是对 ETHash 的修改，其中一个组件，即挖矿过程中必须使用的名为 DAG 的大文件，被缩小了体积并放缓了增长速度。这让显存较小的 GPU 显卡，例如 3GB、4GB 或 6GB 显存的显卡，能够在 Ethereum Classic 上挖矿，并在更长时间内持续挖矿。

## 6. 固定的货币政策

ETC 的货币政策与 Bitcoin 类似：

- 加密货币只为支付矿工的工作而发行，使其成为稳健货币。
- 供应上限为 210,700,000 枚。
- 矿工奖励按递减计划发放，每 28 个月减少 20%。
- 它是协议的一部分，因此货币政策是固定的。
- 加密货币单位可高度分割，达到 10^18。

## 后续课程：深入了解 Ethereum Classic 的特性

本课我们说明了 Ethereum Classic 是原链，并概述了它的部分组成。

在接下来的三课中，我们将更详细地介绍以下特性：

- ETC 的 Code Is Law 理念
- ETC 的货币政策
- ETC 加密货币的单位与面额

---

**感谢阅读本文！**

想了解更多关于 ETC 的信息，请访问：https://ethereumclassic.org
