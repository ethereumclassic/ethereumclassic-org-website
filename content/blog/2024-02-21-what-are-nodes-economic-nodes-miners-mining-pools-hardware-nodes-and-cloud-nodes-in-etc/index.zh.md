---
title: "ETC 中的节点、经济节点、矿工、矿池、硬件节点和云节点分别是什么？"
translation: machine
---

---
**你可以在这里收听或观看本文的视频：**

::video{provider=youtube id=W9y2BrwOMZU}

---

我们最近写了一篇文章，解释为什么[更多节点](/blog/2024-01-16-why-more-nodes-makes-ethereum-classic-more-secure/)会让 Ethereum Classic（ETC）更安全。

我们还写了一篇文章，介绍 ETC 中[节点与矿工](/blog/2024-01-17-the-difference-between-nodes-and-miners-in-ethereum-classic/)的区别，指出人们对挖矿、质押、流动性提供者和收益耕作还存在一些混淆，并澄清了这些概念。

最后，我们还写了一篇文章，帮助用户理解 [ETCNodes.org](https://etcnodes.org/) 上的 ETC [节点数量](/blog/2024-02-20-understanding-the-ethereum-classic-node-count-on-etcnodes-org/)和统计数据。

不过，很多人可能会问，节点到底是什么？网络中又有哪些不同类型的参与者？

本文将介绍什么是节点、经济节点、矿工、矿池、硬件节点和云节点。

## Ethereum Classic 中的节点是什么？

区块链是点对点网络，系统中每台参与的机器都称为节点。

一台机器要成为节点，需要运行一个软件应用，其中包含该网络协议的一整套规则。在 ETC 中，最常用的软件客户端是 [Core Geth](/blog/2022-12-27-core-geth-explained/)。

Ethereum Classic 中那些不创建区块，但不断接收和转发新交易、对新区块也做同样处理的参与计算机，就是所谓的“节点”。

这些机器转发交易和区块，并在本地硬盘上保存整条区块链（也就是“blockchain”）的副本。

![](./1.png)

节点遍布世界各地，承担着一项基本职责，即不断验证交易和区块是否正确、真实。

节点的另一项基本职责，是为 ETC 区块链（其中包含所有用户的账户、余额和智能合约）提供全球范围的冗余，由于它被复制到如此多的地方，几乎不可能被关停或攻击。

## 什么是经济节点？

截至本文撰写时，全球共有 5,063 个 ETC 节点。其中有一部分节点被称为“经济节点”。

经济节点是由生态中的关键商业参与者运行、具有重要金融意义的节点，它们通常每天处理大量资金和大量交易。

例如，[Coinbase](/blog/2023-10-04-buying-and-trading-etc-through-coinbase/)、[Kraken](/blog/2024-02-13-buying-and-trading-etc-through-kraken/) 和 [Binance](https://www.binance.com/en/how-to-buy/ethereum-classic) 等中心化交易所都运行自己的节点，用来验证收到的交易、核对余额、托管客户资金以及向系统发送交易。

这类节点运营者管理着海量交易，托管着数十亿美元的资产，在网络升级时至关重要。

其他类型的经济节点还包括钱包运营商和区块浏览器。

## Ethereum Classic 中的矿工是什么？

除了 ETC 中可见的节点之外，还有另一批机器，其中很多是不可见的，它们就是矿工。

矿工从普通节点接收交易，将其打包成批，通过大量工作为其盖上密码学哈希印章（因此称为“[工作量证明](/blog/2023-02-23-ethereum-classic-course-10-proof-of-work-explained/)”），然后把完成的区块发回网络其他部分进行验证。

矿工对 Ethereum Classic 至关重要，因为他们的工作承担着以下几项职责：

1. 使全球所有参与者之间能够达成共识
2. 保护账本历史不被篡改
3. 在出现分叉时让网络中的计算机重新统一

## 什么是矿池？

ETC 网络中有大量挖矿机器并不以普通节点的形式可见，原因是其中很大一部分通过矿池工作。

矿池运行自己的 ETC 节点，是另一类重要的经济节点。

矿池汇集了来自全球众多矿机的大量算力，并以单个可见的大型参与者身份出现在网络中，拥有巨大的算力。

这对矿工有利，因为通过汇集资源，他们赢得区块的概率更高，收益也能更频繁地到账，而不是偶尔才有。

矿池通过向矿工收取其在矿池中所得挖矿奖励的一定比例来盈利。

ETC 中一些重要的矿池包括 [F2pool](/blog/2023-09-13-mining-ethereum-classic-through-f2pool/) 和 [2miners](/blog/2023-03-14-mining-ethereum-classic-with-an-ipollo-asic-through-2miners-pool/)。

## Ethereum Classic 中的硬件节点是什么？

区块链行业最重要的原则之一，是应当让尽可能多的人运行自己的节点。

这是因为，运行节点后，用户可以自己验证余额，并直接向区块链发送交易，而无需依赖受信任的第三方。

实际做到这一点的方法之一，是购买所谓的“硬件节点”。

硬件节点是专门运行 ETC 节点的设备，通常使用 Core Geth 软件客户端。

个人和企业可以把这些设备安装在家中或办公室，用它们发送交易、验证余额，并通过验证区块和保存完整数据库副本来支持整个区块链。

ETC 中做这类产品的两个重要品牌是 [Dappnode](/blog/2023-04-26-how-run-an-ethereum-classic-node-using-dappnode/) 和 [ETCMC](/blog/2023-09-05-etc-spotlight-etcmc-ethereum-classic-plug-and-play-node-part-i/)。

## 什么是云节点？

由于并非所有人都遵循上一节所说的运行自己节点的原则，一些私营服务提供所谓的 RPC 端点，让用户甚至钱包运营商可以通过它们发送交易和查询余额。

这种方式不太安全，因为用户必须信任这些第三方会正确处理他们的交易和信息。

尽管如此，这些服务在 ETC 这样的区块链中仍可被视为关键基础设施，因此在网络升级时也扮演着重要角色。

ETC 公共 RPC 端点列表可以[在 ETC 社区网站上](/rpc-endpoints/)找到。

---

**感谢阅读本文！**

了解更多关于 ETC 的信息，请访问：https://ethereumclassic.org
