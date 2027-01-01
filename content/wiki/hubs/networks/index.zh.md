---
title: "网络"
summary: "Ethereum Classic 主网、Mordor 测试网和此前的各个测试网及其 Chain ID，以及如何运行自己的私有开发网络。"
sections:
  - title: "运行中的网络"
  - title: "已退役的测试网"
translation: machine
---

Ethereum Classic 有一个主网（Chain ID 61）和一个公共测试网 [[mordor]]（Chain ID 63）。Mordor 和主网一样用 Etchash 挖矿，并且每次升级都先于主网启用，因此适合在合约正式上线前公开试用。它的币没有价值，可以从水龙头领取，也可以在 Core-Geth 中用 `geth --mordor --mine` 自己挖。

对日常开发来说，公共测试网太慢了。在自己的机器上运行一条私有链，发出交易的瞬间就能出块，还可以随时丢弃并在几秒内重新启动。[[local-devnet]] 介绍了如何用 Core-Geth 或本地模拟器运行这样一条链，并采用与主网相同的 EVM 规则。

除少数边缘情况外，ETC 的 EVM 与 Ethereum 保持一致，因此能在 Ethereum 测试网上运行的合约，在 ETC 上的行为也相同。差别出现在 ETC 尚未采纳某项 Ethereum 升级的地方。主网发布前请在 Mordor 上测试，以便发现这类问题。

在 Mordor 之前，ETC 曾同时有多个测试网。Mordor 于 2019-10-04 启动，取代了 Morden、Kensington 和 Nazgul（[启动公告](/blog/2019-10-04-mordor-testnet-launch/)），权威证明网络 Kotti 则与它并行运行到 2023 年。

如果水龙头无法使用，可以到 Ethereum Classic [Discord](/channels/) 的 dev-general 频道申请测试网资金。[[chainlist|Chainlist]] 可以把 Mordor 连同其 RPC 端点和区块浏览器添加到 web3 钱包中（[Chainlist 上的 Mordor](https://chainlist.org/chain/63)）。
