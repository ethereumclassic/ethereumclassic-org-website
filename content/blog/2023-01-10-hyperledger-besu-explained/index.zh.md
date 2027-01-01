---
title: "Hyperledger Besu 详解"
translation: machine
---

---
**你可以在这里收听或观看本期视频：**

::video{provider=youtube id=zmFdK2JlSsI}

---

**本文是系列文章的第六篇，该系列介绍目前在 Ethereum Classic 上运行或正在实现的三个软件客户端。**

该系列包括以下主题：

1. 网络、区块链与加密货币的区别
2. 区块链软件与区块链协议的区别
3. 区块链中有软件客户端和服务器吗？
4. 以太坊虚拟机区块链与 Ethereum Classic
5. Core Geth 详解
6. Hyperledger Besu 详解
7. Erigon 详解

---

## 本系列已介绍的概念

在前四期视频中，我们讲解了网络、区块链和加密货币的基本概念，区块链软件与区块链协议的区别，加密货币网络中是否存在软件客户端和服务器，以及 Ethereum Classic 在以太坊虚拟机（EVM）区块链领域中的定位。

本期视频将运用这些知识，介绍可用于 Ethereum Classic 的软件客户端 Hyperledger Besu，以及它的特性、类型和功能。

## Ethereum Classic 是网络、区块链，也是加密货币

![网络、区块链与加密货币。](./h-besu-chain.png)

正如我们在本系列第一篇中所说：

**Ethereum Classic 是一个网络**，因为它是由机器、节点和一个称为区块链的共享数据库组成的系统。具体来说，它是一个公共网络，软件开源，任何人都可以审计并使用它来参与系统。

**Ethereum Classic 是一条区块链**，因为它的数据库包含一个记录账户和余额的账本，交易在其中被完整传输，形成一条被完整复制的区块链条。

**Ethereum Classic 是一种加密货币**，因为它的账本记录着一种名为 ETC 的币。ETC 稀缺、耐久、创造成本高、便于携带、可分割、可互换、可转让，因此可以用于支付和价值储存。

## Hyperledger Besu 是可用于 Ethereum Classic 的节点客户端

![Hyperledger Besu](./h-besu-logo.png)

区块链是点对点网络，系统中每一台参与的机器都称为节点。

一台机器要成为节点，需要运行一个包含该网络协议规则的软件应用。

Hyperledger Besu 就是一种 Ethereum Classic 网络节点软件，也称为“软件客户端”。

## Hyperledger Besu 既是软件客户端，也是服务器

不过，区块链网络并不是层级化的系统，不存在某些机器比其他机器更有话语权，也没有需要许可的实例或特权。在 ETC 中，所有对等节点地位平等，每 15 秒都复制完全相同的状态。

这种复制意味着所有节点都承担着接收交易和区块并将其转发给其他所有节点的职责。同样，新节点接入网络时，会向已有节点查询网络状态，然后从它们那里下载全部历史数据，这一过程称为初始区块下载（IBD）。

由于网络中所有节点地位平等，并且都向其他所有节点发送和接收信息，因此并不存在明确区分的服务器和客户端角色，每个节点既是服务器也是客户端。

## Hyperledger Besu 是完整的 EVM 节点软件

Hyperledger Besu 是一个节点服务器和客户端，总体上兼容 EVM 标准的所有组件，具体上也支持 Ethereum Classic 的挖矿功能。

此外，它也兼容私有网络和 Ethereum 主网。

因此，Hyperledger Besu 也可以用于权威证明网络（通常是私有网络）和权益证明网络（作为 Ethereum 的执行客户端）。

## Hyperledger Besu 的起源

Hyperledger Besu 软件客户端由 EVM 领域的大型区块链公司 [Consensys](https://consensys.net/) 开发，最初名为 [Pantheon](https://github.com/PegaSysEng/pantheon)。

后来，它被捐赠给了隶属于 Linux 基金会的 [Hyperledger Foundation](https://www.hyperledger.org/)。

Hyperledger 是一个开源组织，支持一系列面向企业级区块链的稳定框架、工具和库。

Pantheon 更名为 [Hyperledger Besu](https://www.hyperledger.org/use/besu)，如今支持私有网络、Ethereum 权益证明和 Ethereum Classic 工作量证明。

## Hyperledger Besu 的独特之处

如上所述，Hyperledger Besu 支持私有网络、Ethereum 权益证明网络和 Ethereum Classic 工作量证明区块链。

为了支持 ETC，它集成了 ETC Hash 挖矿算法。

ETC Cooperative 资助了将 ETC 支持集成进 Hyperledger Besu 主版本软件的工作，因此它不像 Core Geth 那样是主版本的下游版本。

不过，Hyperledger Besu 不包含修正指数主观评分（MESS）功能。该功能让节点运营者可以排除与主网竞争的替代区块链。

Hyperledger Besu 客户端可以用于挖矿。

## Hyperledger Besu 可以承担不同功能

作为 Ethereum Classic 节点软件，Hyperledger Besu 可以用于以下功能：

**验证节点：** 交易所、大型机构投资者和加密资产托管服务需要运行节点，直接在网络中验证自己的持仓。Hyperledger Besu 完全可以胜任这一功能。

**矿工：** 如前所述，Hyperledger Besu 包含 Ethereum Classic 完整的挖矿算法 ETC Hash，因此矿工和矿池都可以用它来运营。

**节点即服务（NaaS）：** 提供 NaaS 服务的初创公司和企业可以使用 Hyperledger Besu 为第三方提供钱包查询、交易处理、统计图表和区块浏览器等服务。

## Hyperledger Besu 支持除轻节点外的多种配置

Hyperledger Besu 可以使用以下配置：

**归档节点：** 存储区块头、交易哈希树（称为 Merkle Patricia 树）以及发送到区块链的所有交易的全部原始数据。这是体积最大、运行最重、下载时间最长的一种节点。

**全节点：** 存储区块头和 Merkle Patricia 树，但不存储所有原始交易。这种节点相对安全，下载速度比归档节点快得多，运行起来也更轻。

Hyperledger Besu 不能用作轻客户端或轻节点。

## 如何运行 Hyperledger Besu

要将 Hyperledger Besu 作为 Ethereum Classic 节点运行，节点运营者和矿工需要前往 Github 上的以下仓库下载客户端：

[https://github.com/hyperledger/besu](https://github.com/hyperledger/besu)

要让它连接 ETC 区块链，启动时需要使用以下命令：

`--network=classic`

---

**感谢阅读本文！**

下载并开始使用 Hyperledger Besu，请访问：[https://github.com/hyperledger/besu](https://github.com/hyperledger/besu)

想了解更多关于 ETC 的信息，请访问：[https://ethereumclassic.org](/)
