---
title: "通过本地 DappNode 让 MetaMask 连接 ETC"
translation: machine
---

---
**你可以在这里收听或观看本文的视频：**

::video{provider=youtube id=4df8281L6F0}

---

像 Ethereum Classic（ETC）这样的区块链有两类参与者：矿工和节点。

矿工负责生产区块，并按区块获得 ETC 奖励作为工作报酬。

节点接收用户发来的新交易，向用户提供其账户和余额信息，并验证矿工生产的区块。

MetaMask、Trust Wallet、Emerald、Ledger 和 Trezor 等钱包，每次向 ETC 发送交易或查看账户时，都需要连接到一个节点。

然而，与节点的连接方式和配置不同，安全保障也不同。

本文将说明这些差异是什么，以及如何通过 DappNode 把你的 MetaMask 钱包连接到本地 ETC 节点。

## 什么是 DappNode？

由于区块链体积庞大（目前一个 ETC 全节点约为 57 GB），运行节点的成本相对较高，很难在普通电脑上运行，更不用说日常使用的机器了。

为了解决这个问题，一些公司开发了非常实用的专用设备，专门用来运行区块链节点。

DappNode 就是这样一家公司，它的产品 [DappNode Home](https://dappnode.com/en-us/collections/all) 是一台连接家庭或办公室本地 WiFi 网络的设备，用户可以在上面搭建不同的区块链节点，包括 ETC 主网节点。

DappNode 还提供另一项服务，它可以作为你钱包的本地 RPC 端点。

## 什么是 RPC 端点？

每当钱包、矿池、独立矿工、DApp、开发团队或其他类型的终端用户需要向 ETC 发送交易或智能合约时，都需要把它们发送给网络节点，由节点接收数据并转发给网络中的其他节点。

节点也用于查询区块链，以查看账户和余额。

当一个节点作为向 ETC 提交交易和数据、或提供账户和余额信息的窗口时，它就被称为端点或 RPC 端点。

“RPC”是“Remote Procedure Call”（远程过程调用）的缩写，通常是机器之间相互通信、协同运作所使用的协议。

## 什么是 RPC 端点提供商？

有些个人或组织运行自己的节点并直接使用，这是最安全的配置，因为节点在本地，是可信的。

但也有人更愿意专注于自己的业务，让第三方提供节点运营服务。

为此，市场上有[公共节点服务](/rpc-endpoints/)，它们的运作方式大致类似云服务，运行 ETC 节点并提供 RPC 端点。这些端点就像 URL 地址，接受公众提交的交易或查询。

终端用户使用这些服务来发送交易和智能合约或查询区块链，而不必运行自己的 ETC 节点。这种配置的安全性较低。

## 钱包也提供端点服务

使用 Trust Wallet、Ledger 或 Trezor 等钱包时，这些公司所用的端点已经内置在钱包软件中。

许多钱包提供商使用公共端点服务，比如 ETC 的 [Rivet](https://rivet.cloud/) 或 Ethereum 的 [Infura](https://www.infura.io/)。

另一些钱包更加开放，允许用户更换端点，把应用指向自己喜欢的任何端点。

MetaMask 就属于后一类。

## 通过 DappNode 使用自己的端点

![](./banner.png)

MetaMask 用户不仅可以使用自己想用的 RPC 端点，无论是本地的还是第三方的，还可以在钱包中添加和删除区块链网络。

大多数使用 ETC 的 MetaMask 用户已经把 Ethereum Classic 作为一个网络添加到钱包中，具体方法我们在[这里](/blog/2022-12-21-using-ethereum-classic-with-metamask/)介绍过。

不过，大多数用户把钱包配置为连接一个名为 Rivet（上文提到过）的公共提供商作为 RPC 端点。

为了更安全，用户可以购买一台 DappNode，运行一个 ETC 节点（方法我们在[这里](/blog/2023-04-26-how-run-an-ethereum-classic-node-using-dappnode/)介绍过），并把它作为访问 ETC 网络的本地入口，这样更安全。

接下来几节将说明如何把你的 MetaMask 连接到本地 DappNode，把它用作 RPC 端点。

### 1. 打开本地 DappNode 界面

![](./1.png)

当你的 DappNode 已经设置好，并在本地 WiFi 网络上运行 ETC 主网节点后，在浏览器中访问 URL“my.dappnode”，连接到 DappNode 的用户界面。进入后，点击左侧竖向菜单中的“Packages”链接。

### 2. 选择 ETC Core Geth

![](./2.png)

在下一个界面中，你会看到正在运行的所有软件包和节点。在 DappNode 上，你可以运行 ETC 主网 Core Geth 节点、ETC 测试网节点，甚至 Bitcoin 节点或其他区块链节点。

要访问 ETC，请点击“ETC Core Geth”软件包。

### 3. 找到并复制本地 RPC 端点

![](./3.png)

在下一个界面中，你会看到 ETC Core Geth 节点的信息，其中有一行标题为“Querying API”。这一行中的 URL 就是运行在 DappNode 硬件上的本地 ETC 节点的 RPC 端点。我们的例子中是：http://etc-core-geth.public.dappnode:8545 。

复制这个 RPC 端点 URL。

### 4. 打开 MetaMask 主菜单

![](./4.png)

接下来要把 RPC 端点粘贴到 MetaMask 中，让它连接到本地 DappNode。为此，打开 MetaMask，输入密码，然后打开右上角的主菜单。

### 5. 进入设置菜单

![](./5.png)

菜单打开后，点击“Settings”链接。

### 6. 进入网络菜单

![](./6.png)

进入设置菜单后，点击“Networks”链接。

### 7. 打开 Ethereum Classic 网络

![](./7.png)

在下一个界面中，你会看到 MetaMask 中的所有网络。其中一个是“Ethereum Classic”，因为你很可能之前已经配置过它。点击它。

### 8. 找到并替换当前的 RPC 端点 URL

![](./8.png)

在下一个界面中，你会看到包含 ETC 网络全部数据的表单。第二行是“New RPC URL”字段，这里填的应该是 Rivet 或其他公共端点。要使用本地 DappNode，你需要粘贴 DappNode 的 RPC 端点 URL。我们的例子中粘贴的是：http://etc-core-geth.public.dappnode:8545

### 9. 点击保存

![](./9.png)

把本地 ETC Core Geth 节点的 DappNode RPC 端点粘贴到“New RPC URL”字段后，点击“Save”。

恭喜！现在你可以通过本地 DappNode 上的 ETC 节点使用 MetaMask 了！

---

**感谢阅读本文！**

想了解更多关于 ETC 的信息，请访问：https://ethereumclassic.org
