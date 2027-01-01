---
title: "解读 ETCNodes.org 上的 Ethereum Classic 节点数量"
translation: machine
---

---
**你可以在这里收听或观看本文的视频：**

::video{provider=youtube id=PJqTELf20IY}

---

节点数量对任何区块链都非常重要，因为一个加密货币网络的节点越多，它就[越安全](/blog/2024-01-16-why-more-nodes-makes-ethereum-classic-more-secure/)。

要追踪 Ethereum Classic（ETC）的节点数量，可以访问 [etcnodes.org](https://etcnodes.org/) 查看上面的统计数据。

![](./1.png)

本文将介绍如何解读这些统计数据。

ETCNodes 网站分为两个部分：

- 主区域，列出每个节点及其统计数据，
- 以及右侧的侧边栏，以可视化方式展示汇总统计。

下面我们将逐一解释每项统计。

## 主区域

主区域显示在 ETC 区块链中发现的每一个节点，并以列的形式展示每个节点的统计数据。

![](./2.png)

各列如下：

**Node ID：** ETC 中的每个节点都有一个十六进制数作为其唯一标识。主区域的第一列列出了所有节点的 ID。

**Country：** ETC 中的每个节点都可以通过其 IP 地址进行地理定位。这一列列出每个节点所在的国家。

**Client：** 世界上任何人都可以下载 ETC 客户端软件来运行 ETC 节点。不过，任何时候都可能存在不止一种客户端品牌。这一列按客户端品牌列出每个节点。

**Identity：** 有时同一款节点客户端软件可能关联不同的服务。例如，在 ETC 中，有些 [Core Geth](/blog/2022-12-27-core-geth-explained/) 客户端被集成在 [ETCMC](/blog/2023-09-05-etc-spotlight-etcmc-ethereum-classic-plug-and-play-node-part-i/) 或 [DappNode](/blog/2023-04-26-how-run-an-ethereum-classic-node-using-dappnode/) 等硬件节点产品中。为了区分这些变体，这一列逐一列出它们

**Version：** 运行 ETC 节点的软件客户端可能来自不同时期。核心开发者升级软件时，会相应更改每个版本的版本号。这一列按版本列出节点。

**Protocol (eth)：** 节点之间使用协议进行通信，这些协议也有版本。“eth”是一种便于节点之间交换 Ethereum 区块链信息的协议，最新版本是 v68。

**Protocol (Snap)：** “snap”协议是节点之间的另一种通信方式，便于节点之间交换 Ethereum 状态快照。这项功能是可选的，这一列显示哪些节点启用了它以及使用的版本。

**Fork ID：** 区块链在升级（也称“分叉”）过程中，网络中可能仍有运行旧版软件的节点。这一列显示每个节点运行在哪个分叉上。

**Uptime：** “uptime”列表示每个节点从何时起一直连接在网络上。

**Last Seen：** ETCNodes 网站是通过运行自己的节点来发现其他节点的，因此它可以记录最后一次与网络中每个节点连接的时间。这一列显示的就是这个信息。

## 侧边栏

侧边栏是一列纵向排列的汇总统计，并以可视化形式呈现。

![](./3.png)

网站这一部分的各个小节如下：

**Map：** 由于每个节点都可以进行地理定位，它们会显示在该区域顶部的地图上。每个国家按颜色区分，表示托管在那里的节点数量多少，并标注具体的节点数。

**Clients：** 这一小节以饼图显示节点按客户端软件品牌的分布。

**Fork ID (Current)：** 这一小节以饼图显示系统中当前运行的节点按当前分叉 ID 的分布。

**Fork ID (Next)：** 如果有待通过分叉升级网络的新版本，这张图表会显示系统中有多少节点已为下一次升级做好准备。

**Protocol (eth)：** 这一小节以饼图显示节点按“eth”协议版本的分布。

**Protocol (snap)：** 这一小节以饼图显示选择使用“snap”协议的节点按协议及版本的分布。

---

**感谢阅读本文！**

了解更多关于 ETC 的信息，请访问：https://ethereumclassic.org
