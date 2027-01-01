---
title: "使用 Ethereum Classic 测试网 Mordor"
translation: machine
---

---
**你可以在这里收听或观看本文的视频：**

::video{provider=youtube id=0hutSdb-dV8}

---

区块链是一个网络，世界各地有许多节点和矿工在这个系统上工作，处理交易、构建区块。

核心开发者不断改进节点软件客户端，集成协议升级，修复漏洞。

DApp 开发者时刻都在构建新的 DApp 或升级已有的 DApp，企业则部署智能合约来执行与交易对手的协议。

以上这些都可能在主网络（主网）上使用真实的资金和合约实时进行，而所有组件通常都会尽可能经过实战检验，以减少错误。

那么，这些系统、升级和组件在部署到真实世界之前，是在哪里运行和试验的呢？

## 什么是测试网？

为了确保上一节提到的所有东西在部署到真实世界之前都能得到试验和检查，区块链社区维护着所谓的测试网。

测试网基本上就是主网的克隆，它的作用是提供一个尽可能相同的环境，用来测试所有新的系统和组件。

测试网的运作方式与主网络相同，它们有加密货币、记录账户和余额的账本，对于可编程区块链来说还有智能合约和 EVM，并且是完整复制的。

有些测试网采用工作量证明，有些则可能采用权益证明或权威证明。

## 测试网如何使用？

核心开发者、DApp 开发者、个人和企业在以下场景中使用测试网：

**测试升级：** 每当协议发生变更，或者以太坊虚拟机（EVM）要升级时，区块链核心开发者都会在相应的测试网上测试所有这些变更。测试网会进行演练，在特定的区块高度实施升级，就像最终在主网上发生的那样。

**测试漏洞修复：** 与升级一样，协议或软件客户端的漏洞修复也会先在测试网上测试，以确保它们能达到预期的效果。

**测试智能合约：** 当个人或企业希望在主网部署之前测试智能合约时，可以使用测试网来试运行所有功能，检查它们是否正常工作。

**测试 DApp：** DApp 开发者在把应用正式投入主网生产之前，会在测试网上测试他们的应用、特性和功能。

## ETC Mordor 测试网

Ethereum Classic（ETC）Mordor 测试网是 ETC 的平行克隆网络，用作升级、漏洞修复、智能合约和 DApp 在真实世界中实施和使用之前的试验和测试环境。

作为测试网，Mordor 并不像 ETC 主网那样追求不可篡改。它本来就是为了在必要时被修改、被弄坏、被修复和重启而建立的。这正是测试网作为试验场的价值所在，在部署到真实世界之前先把所有风险都跑一遍。

ETC 网络的链 ID 是 61，而 Mordor 使用链 ID 63，Mordor 的创世区块也与 ETC 网络不同，因此节点对等方在加入之前会检查所有这些不同的参数。

Mordor 和 ETC 一样是工作量证明区块链，也是区块链行业 EVM 网络群中的又一个网络。

## Mordor 如何使用？

Mordor 测试网的加密货币是 mETC，非常便宜。事实上，它由志愿者通过所谓的“水龙头”分发和捐赠，供所有人使用。

这让 Mordor 成为一个测试升级、智能合约和 DApp 的低成本环境。Mordor 测试网的节点运营者也可以挖 mETC、创建区块，这是重现 ETC 主网环境的关键。

网络中的所有参与者都是志愿者，他们希望为 ETC 提供一个良好的测试环境。

开发者可以在正式投入生产之前先把 DApp 部署到 Mordor 上，测试网的出块时间与 ETC 相同，每个区块 13 秒。

## 使用 Core Geth 客户端运行 Mordor 节点

![使用 --mordor 命令运行 Mordor。](./1.png)

运行 Mordor 节点的一种方法是下载 Core Geth 软件客户端，与主网使用的相同，只是启动时不要用“--classic”命令，而是用“--mordor”参数。

获取 Core Geth 的链接如下：

https://github.com/etclabscore/core-geth/releases/

要在 Mordor 测试网上发送交易、部署 DApp 或智能合约，需要使用的本地端口是：

http://localhost:8545

## 使用 DappNode 运行 Mordor 节点

![使用 DappNode 运行 Mordor。](./2.png)

在 DappNode 上运行 ETC 节点的开发者和用户，需要下载“Etc Mordor Core Geth”软件包并等待它完成同步。

要向 Mordor 发送交易、部署 DApp 或智能合约，DappNode 上需要使用的本地端口如下：

http://etc-mordor-core-geth.public.dappnode:8545

## 通过公共端点连接 Mordor

如果开发者或用户想在部署之前测试，但不想运行完整的 ETC Mordor 测试网节点，可以使用公共端点来发送交易、DApp 和智能合约。

ETC 生态系统所有端点的列表见以下链接：

https://ethereumclassic.org/network/endpoints

访问 Mordor 最常用的端点由 ETC Cooperative 提供，地址如下：

https://rpc.mordor.etccooperative.org/

## 获取用于测试和支付交易手续费的 Mordor 币

如前所述，用于为 Ethereum Classic 做测试的 Mordor 测试网使用一种叫 mETC 的币。

这种币可以通过挖矿获得，也可以从志愿者提供的所谓“水龙头”领取测试用的捐赠。

一个很受欢迎的水龙头由 Hebe Block 团队运营，链接如下：

https://easy.hebeswap.com/#/faucet

## 在 Mordor 测试网上挖矿

在 Mordor 测试网上开始挖矿最简单的方法，是运行 Core Geth 节点软件客户端并启用挖矿。

为此，需要在命令行中输入的参数是“--mordor --mine”。

如果还没有设置用于挖矿的 ETC 地址，就必须输入一个“etherbase”才能开始挖矿，它类似于 Bitcoin 中的“coinbase”。etherbase 是矿工希望接收区块奖励的地址。

设置 etherbase 需要输入的命令是“--miner.etherbase [你的地址]”。例如：

```
--miner.etherbase 0xdf7d7e053933b5cc24372f878c90e62dadad5d42
```

在 Mordor 上挖矿的完整说明见以下链接：

https://etclabscore.github.io/core-geth/JSON-RPC-API/modules/miner/

---

**感谢阅读本文！**

想了解更多关于 ETC 的信息，请访问：https://ethereumclassic.org
