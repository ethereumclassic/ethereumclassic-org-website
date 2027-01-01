---
title: "Ethereum Classic 是 Bitcoin 的理念加 Ethereum 的技术"
translation: machine
---

---
**你可以在这里收听或观看本文的视频：**

::video{provider=youtube id=wK-PyAOG0WM}

---
2009 年 1 月，Satoshi Nakamoto 启动了 Bitcoin 网络。此前在 2008 年 10 月，他已经发布了 Bitcoin [白皮书](https://bitcoin.org/bitcoin.pdf)，其中[14 次](https://etherplan.com/2020/02/29/satoshi-nakamoto-mentioned-trust-minimization-14-times-in-the-bitcoin-white-paper/10210/)提到了信任最小化。

不过，Bitcoin 作为一项技术，完成的任务非常简单：它是一个只记录账户和余额的账本，人们可以发送交易，把钱从一个账户转到另一个账户。仅此而已，别无其他。

然而，它提供的服务简单，并不能抹杀它所实现的惊人创新和理念目标。Satoshi Nakamoto 发明的工作量证明机制是人类的一次巨大飞跃，可以与 15 世纪 50 年代的印刷术或 20 世纪 90 年代的互联网相提并论。这是货币运作方式上一次历史性的范式转变。

Bitcoin 在信任最小化方面的理念和成就，意味着个人和企业现在可以自己掌控、自己保管资金，无需任何中介。他们还可以以无需许可、抗审查的方式发送交易进行转账。

在银行体系中，由服务商保管财富，并授予所有者经许可的访问权。在 Bitcoin 中，所有者自己保管财富，无需任何许可就可以随意处置。

这源自坚实的 [Cypherpunk](https://en.wikipedia.org/wiki/Cypherpunk)（密码朋克）理念基础。他们的目标是在点对点系统中实现稳健且去中心化的货币，而实现这一目标的唯一途径是消除受信任的第三方。Satoshi 在论文第一段就写下这句话，绝非巧合：

*"...but the main benefits are lost if a trusted third party is still required..."*（“……但如果仍然需要受信任的第三方，主要的好处就丧失了……”）

要实现信任最小化的目标，工作量证明技术是根本。这种被称为中本聪共识的共识机制，主要好处在于，网络中的所有参与者只需验证矿工发送新交易区块时产生的工作量证明哈希，就能每 10 分钟对账本达成完全一致的状态。

此外，同一特性还让任何参与者都可以随时退出和加入网络，无需请求许可，也不受任何人监督。

这些好处，加上工作量证明中的“工作”通过筑起一道安全墙保护交易的完整性，并为造币设定了成本，使其成为稳健货币，让这个系统得以在没有受信任第三方的情况下运行。

Bitcoin 的核心创新是这种级别的安全性，而不是什么最新的花招或噱头。

Ethereum Classic 拥有完全相同的理念。尽管所有[主要的智能合约网络](https://coinmarketcap.com/view/smart-contracts/)都在使用权益证明，甚至 Ethereum 在 2022 年 9 月也从工作量证明[迁移](https://ethereum.org/en/upgrades/merge/)到了权益证明，ETC 仍然坚持工作量证明共识机制。

在 ETC 中，和在 Bitcoin 中一样，创新在于通过信任最小化实现安全。

但 Ethereum Classic 的运作方式与 Bitcoin 不同。ETC 的设计与 Ethereum 完全相同。换句话说，它是一条 EVM 区块链。

什么是 EVM 区块链？

密码朋克的另一个目标，是把[智能合约](https://en.wikipedia.org/wiki/Smart_contract)，也就是去中心化的软件程序，整合进数字货币网络。如果像 Bitcoin 这样的去中心化货币，要使用它、为它编程，却得依赖托管在中心化服务器、数据中心或云服务上的应用，那它还有什么用？

这正是 Vitalik Buterin 在 2013 年发明的解决方案：[Ethereum](https://ethereum.org/en/whitepaper/)。

与 Bitcoin 一样，Ethereum 在账本中记录账户和余额；但与 Bitcoin 不同的是，Ethereum 还支持添加智能合约，也就是可以用来为货币编程的去中心化软件程序。这让 Ethereum 成为一条可编程区块链。

以太坊虚拟机（EVM）模型由以下部分组成：

1. 一个记录账户和余额的账本，以及一种加密货币。
2. 一台在网络所有参与节点上复制运行的虚拟机，使其成为一台虚拟的去中心化计算机。
3. 虚拟机可以执行的一百二十多个操作码（opcode），使其接近[图灵完备](https://en.wikipedia.org/wiki/Turing_completeness)。
4. 一种名为 Solidity 的编程语言，可以生成虚拟机能够执行的软件程序代码。
5. 能够把这些程序存储在网络数据库中，而数据库在所有参与节点上复制，使程序去中心化，也就是所谓的“智能合约”。
6. 一套 gas 系统，为虚拟机中每个操作码规定所消耗的计算单位数量，这种单位称为 gas，必须由用户付费，这样运行虚拟机的所有节点都能为其工作获得报酬，并知道何时停止执行程序，以去中心化的方式解决停机问题。
7. 每 15 秒产生一个新交易区块。

把上述所有特性结合起来，Ethereum 网络完成了在 Bitcoin 这种基础账户余额网络上加入智能合约的任务。

Ethereum Classic 的设计与 Ethereum 完全相同，具有相同的特性。这是因为 Ethereum Classic 其实就是最初的 Ethereum！

Ethereum 和 Ethereum Classic 从 2015 年诞生起就是同一条链，但由于 2016 年一场名为 [TheDAO](https://en.wikipedia.org/wiki/The_DAO_(organization)) 的争议，Ethereum 从主网分裂出去，走上了与 ETC 完全不同的理念道路。

![ETC 是原链，ETH 是分叉。](./etc-is-the-original-chain.png)

争议在于，Ethereum 一方希望人为没收一名黑客的资金并归还给原所有者，而 Ethereum Classic 一方希望坚守区块链不可篡改的理念，不没收资金，让人们在网络之外解决这些问题。这一原则在 ETC 中被称为 [*Code Is Law*](/why-code-is-law/)，是其最根本的信条。

分裂之后，Ethereum 决定遵循一种名为[弱主观性](https://blog.ethereum.org/2014/11/25/proof-stake-learned-love-weak-subjectivity)的理念。这是它迁移到安全性较低的权益证明共识机制的道德基础，而权益证明本质上就是以与银行体系非常相似的方式运行网络。弱主观性有一个被称为“社会共识”的最后安全手段，意思是网络内发生的任何事情，最终都可以由网络参与者修改、纠正或人为管理。这与 Bitcoin 以及 Ethereum Classic 信任最小化和不可篡改的理念完全背道而驰。

这就是为什么在 Ethereum Classic 中我们说“ETC 是 BTC 的理念加 ETH 的技术”。

由于这些设计选择，ETC 的系统让货币和去中心化应用都处在工作量证明区块链的同一个安全环境中。借助这项技术，可以设计出这样的去中心化应用（DApp）：即使 DApp 的创始人或公司消失了，智能合约、账户和余额依然可以在区块链中完好无损。

ETC 融合了两个世界的精华：一边是工作量证明这一出色的共识机制，具备真正的抗审查、无需许可和不可篡改；另一边是智能合约的可计算性、可编程性和多用途性。

在 ETC 中，货币和 DApp 都是去中心化、不可篡改、无需许可且抗审查的。这正是 *Code Is Law* 原则的精髓，而这一原则在很大程度上由 Bitcoin 发明的工作量证明共识机制与 Ethereum 的智能合约创新相结合来支撑。

---

**感谢阅读本文！**

想进一步了解 ETC，请访问：https://ethereumclassic.org
