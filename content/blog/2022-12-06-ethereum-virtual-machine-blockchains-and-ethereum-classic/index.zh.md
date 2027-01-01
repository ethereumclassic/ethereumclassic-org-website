---
title: "Ethereum 虚拟机区块链与 Ethereum Classic"
translation: machine
---

---
**你可以在这里收听或观看本文的视频：**

::video{provider=youtube id=vedsLsb12Xo}

---

**这是系列文章的第四篇，本系列将介绍目前在 Ethereum Classic 上运行或正在部署的三个软件客户端。** 

本系列包括以下主题：

1. 网络、区块链和加密货币有什么区别
2. 区块链软件和区块链协议有什么区别
3. 区块链中有软件客户端和服务器吗？
4. Ethereum 虚拟机区块链与 Ethereum Classic
5. Core Geth 详解
6. Hyperledger Besu 详解
7. Erigon 详解

---

## 不可编程区块链与可编程区块链

根据区块链所采用的组件和设计选择，它可以是一本只有账户、余额和加密货币的简单账本，也可以是一个更复杂、更灵活的系统，拥有账户、余额、加密货币和智能合约，从而具备可编程性。

在上一篇文章中，我们解释了什么是软件客户端和服务器，并把区块链节点软件定义为客户端和服务器的结合体。本文将解释智能合约区块链客户端-服务器的一个重要组成部分，即 Ethereum 虚拟机（简称 EVM），以及这种模型如何成为可编程性的行业标准。

了解这些细节，有助于我们理解 Ethereum Classic 的各个软件客户端是什么，以及它们如何运作。

## 什么是 Ethereum 虚拟机（EVM）？

![EVM 中 120 多个操作码中的 11 个](./evm-etc-opcodes.png)

区块链客户端-服务器中的 EVM，正是把智能合约带入区块链行业的那项创新。

它是一个表现得像计算机的软件组件。作为节点软件的一部分，它在网络中的所有机器上复制，因此是一台去中心化的虚拟机。

它的工作原理是，它拥有 120 多个计算操作码（简称 opcode），合在一起几乎可以实现完整的可计算性。

由于客户端-服务器可以安装在运行各种操作系统的多种计算机上，EVM 让节点既能在本地环境中用本地机器运行，又能以统一且兼容的计算标准与全球区块链节点网络交互。

这保证了网络运行和智能合约执行方式的统一。

## 作为标准的 EVM 模型

![众多 EVM 区块链](./evm-etc-chains.png)

由于许多项目都模仿 EVM 模型来设计自己的区块链，它已经成为行业标准。

作为一种标准，EVM 家族中任何一个系统的变化都可以被集成到其他系统中。

由于它是开源的，任何人都可以贡献代码，任何人都可以复制改动或升级。

所有项目都应让自己的系统与 EVM 标准保持一致，这样可以加强协调，降低开发者和用户的切换成本和锁定成本，并提高网络之间的互操作性。

EVM 标准不仅包括 EVM，还包括 Ethereum 协议的总体格式。

协议的组成部分如下：

1. 一个执行操作码的 EVM。
2. 一个 GAS 系统，为每个操作码设定计算成本，以防止垃圾交易和停机问题。
3. 一种名为 Solidity 的编程语言，让开发者可以构建由 EVM 执行的 DApp。
4. 状态转换，让 EVM 可以接收输入、执行程序并产生新的状态输出。
5. 把软件程序（智能合约）存储在账本中，使其成为去中心化程序。

## 市场上有哪些 EVM 区块链？

![EVM 区块链](./evm-etc-standard.png)

EVM 区块链是指采用 EVM 标准来设计系统的区块链项目，因此它们拥有的组成部分与上面描述的几乎相同。

遵循这一标准的主要区块链包括：

**权益证明：**

- Ethereum
- BNB Smart Chain
- Cardano（通过侧链）
- Polkadot（通过平行链）
- TRON
- Solana
- Avalanche
- Polygon
- EOS

**工作量证明**

- Ethereum Classic

## 作为 EVM 区块链的 Ethereum Classic

![ETC 是全球最大的工作量证明 EVM 区块链](./evm-etc-best.png)

从上面的列表可以看出，Ethereum Classic 是唯一一条主要的工作量证明智能合约区块链，也是全球最大的一条。

事实上，Ethereum Classic 是最初的 EVM 区块链，因为 Ethereum 在 2016 年由于 The DAO 事件从它分裂出去，成为第二条 EVM 兼容链。

Ethereum Classic 已经更新了 EVM 标准的所有最新功能和升级，只有少数与其“Code Is Law”原则不一致的除外，例如它没有迁移到权益证明，并保持固定的货币政策。

这意味着 ETC 将继续作为工作量证明区块链存在。正因为采用这种共识机制，它是地球上最大、因而也最安全的智能合约区块链。

## Ethereum Classic 的 EVM 软件客户端 

![ETC EVM 客户端-服务器](./evm-etc-client-servers.png)

Ethereum Classic 有三个软件客户端-服务器，其中两个已投入运行，分别是 [Core Geth](https://github.com/etclabscore/core-geth) 和 [Hyperledger Besu](https://github.com/hyperledger/besu/)，另一个正在 ETC 上部署，叫作 [Erigon](https://github.com/ledgerwatch/erigon)。

这三个节点客户端-服务器都符合 ETC 版本的 EVM 模型和标准，但它们之间存在一些关键差异，让每个客户端在各自的领域中独具特色。

这将是我们接下来三篇文章的主题，我们会逐一介绍它们。

---

**感谢阅读本文！**

想了解更多关于 ETC 的信息，请访问：https://ethereumclassic.org
