---
title: "Erigon 详解"
translation: machine
---

---
**你可以在这里收听或观看本文的视频：**

::video{provider=youtube id=gBU56Ed4ltQ}

---

**本文是系列文章的第七篇，该系列介绍目前在 Ethereum Classic 上运行或正在接入的三个软件客户端。**

本系列包括以下主题：

1. 网络、区块链与加密货币的区别
2. 区块链软件与区块链协议的区别
3. 区块链中有软件客户端和服务器吗？
4. 以太坊虚拟机区块链与 Ethereum Classic
5. Core Geth 详解
6. Hyperledger Besu 详解
7. Erigon 详解

## 本系列回顾的概念

在前四篇文章中，我们介绍了网络、区块链和加密货币的基本概念，区块链软件与区块链协议的区别，加密货币网络中是否存在软件客户端和服务器，以及 Ethereum Classic 在以太坊虚拟机（EVM）区块链中的定位。

本文将运用这些知识，介绍将与 Ethereum Classic 配合使用的 Erigon 软件客户端，以及它的特性、类型和功能。

## Ethereum Classic 是网络、区块链，也是加密货币

![ETC 网络](./etc-network.png)

正如我们在本系列第一篇文章中所说：

Ethereum Classic 是一个网络，因为它是由机器、节点和一个称为区块链的共享数据库组成的系统。具体来说，它是一个公共网络，其软件开源，任何人都可以审计并使用它来参与这个系统。

Ethereum Classic 是一条区块链，因为它的数据库包含一个记录账户和余额的账本，交易在其中被完整传播，并形成一条被完整复制的区块链条。

Ethereum Classic 是一种加密货币，因为它的账本记录着一种名为 ETC 的币，它稀缺、耐久、创造成本高、便于携带、可分割、可互换、可转移，因此可以用于支付和价值储存。

## Erigon 将成为支持 Ethereum Classic 的节点客户端

![Erigon](./erigon-brand.png)

区块链是点对点网络，系统中每台参与的机器都叫作节点。

一台机器要成为节点，就需要运行一个软件应用，其中包含该网络协议的全部规则。

Erigon 是一款以太坊网络节点软件，也叫“软件客户端”，目前正在适配 Ethereum Classic。

因此，Erigon for ETC 目前处于实验阶段，可以下载使用和测试，但还不算稳定。

核心开发者表示，目前对 ETC 的支持进展顺利。

## Erigon for ETC 既是软件客户端，也是服务器

区块链网络不是层级化的系统，不存在某些机器比其他机器更有话语权，也没有需要许可的实例或特权。在 ETC 中，所有对等节点都是平等的，每 15 秒都会复制完全相同的状态。

这种复制意味着所有节点都承担接收交易和区块并将其转发给其他所有节点的职责。同样，当新节点接入网络时，它们会向现有节点查询网络状态，然后从这些节点下载全部历史数据，这个过程叫作初始区块下载（IBD）。

由于网络中所有节点地位平等，且都与其他所有节点互相收发信息，因此并不存在截然不同的服务器和客户端角色，每个节点既是服务器也是客户端。

## Erigon for ETC 将是完整的 EVM 节点软件

Erigon for ETC 将是一个节点服务器兼客户端，总体上兼容所有 EVM 标准组件，具体而言也兼容 Ethereum Classic 的挖矿功能。

## Erigon 的起源

Erigon 是 Go-Ethereum 的分叉，后者是以太坊网络上最流行的软件客户端。

它由一个[同名团队](https://twitter.com/ErigonEth)开发，目标是让节点同步更快，并减少磁盘存储占用。

他们的做法是优化节点运行的诸多流程，但重点在于改变同步方式和修改数据结构。

## Erigon 的独特功能

他们采用的同步方式叫作[分阶段同步（staging）](https://erigon.substack.com/p/staged-sync-and-short-history-of)。

这种方式不是在从其他节点获取每个区块时逐个下载并验证，而是由 Erigon 先下载整条链，再在本地离线单独完成验证。

在数据结构方面，他们对 Merkle 树做了修改，以实现更快的写入和同步。

## Erigon for ETC 可以有不同配置

Erigon 完成适配后，将成为功能完整的 Ethereum Classic 客户端兼服务器，可以启用以下配置：

**归档节点：** 存储区块头、交易哈希树（称为 Merkle Patricia 树）以及发送到区块链的所有交易的原始数据。这是体积最大、运行负担最重、下载耗时最长的节点类型。

**全节点：** 存储区块头和 Merkle Patricia 树，但不存储所有原始交易。这种节点相对安全，下载速度比归档节点快得多，运行也更轻量。

**轻节点：** 只存储区块头，别无其他。这种节点下载极快、运行最轻，但安全性低得多，依赖性也更强，因为它总是需要网络中的其他节点确认 Merkle Patricia 树中的交易哈希，才能验证交易。

## Erigon for ETC 可以有不同功能

作为一款可配置且灵活的节点软件，Erigon 完全适配 ETC 后，可以用于以下功能：

**验证节点：** 交易所、大型机构投资者和加密资产托管服务需要运行节点，直接在网络中核实自己的持仓。作为功能完整的节点客户端，Erigon for ETC 可以承担这一功能。

**矿工：** Erigon for ETC 稳定后，将包含 Ethereum Classic 的完整挖矿算法，因此矿工和矿池都可以用它来运营。

**节点即服务（NaaS）：** 提供 NaaS 服务的初创企业和公司可以用 Erigon 为第三方提供钱包查询、交易处理、统计和图表以及区块浏览器服务。

## 如何在 Ethereum Classic 上运行 Erigon

要把 Erigon 作为实验性的 Ethereum Classic 节点运行，节点运营者和矿工需要前往 Github 上的以下仓库下载客户端：

https://github.com/ETCCooperative/erigon

要让它指向 ETC 区块链，需要用以下命令启动：

```--erigon –chain classic```

---

**感谢阅读本文！**

想了解更多关于 Erigon for ETC 的信息，请访问：https://github.com/ETCCooperative/erigon

想了解更多关于 ETC 的信息，请访问：https://ethereumclassic.org
