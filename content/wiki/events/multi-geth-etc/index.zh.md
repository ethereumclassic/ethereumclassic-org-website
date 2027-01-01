---
title: Multi-Geth 添加 Ethereum Classic 支持
summary: 2018-04-02，面向多个网络的 go-ethereum 分叉 multi-geth 的开发者宣布为 Ethereum Classic 提供 alpha 支持，2018-04-08 发布的 v1.8.4 版本包含了该支持。
caption: 一个多网络 go-ethereum 分叉添加 ETC alpha 支持。
translation: machine
---

2018-04-02，Reddit 账号 ellaismer 告诉 r/EthereumClassic，其团队（“另一个区块链项目背后的开发者”）构建了 multi-geth。它是“一个从 Ethereum 基金会版本分叉的 go-ethereum 客户端，旨在紧跟上游变更，并支持多个 Ethereum 网络。”帖子称“我们刚刚添加了对 Ethereum Classic 网络的 alpha 支持。”当时 ETC 支持尚未进入版本发布，因此测试者从源码构建，并用 `--classic` 参数运行（[Reddit](https://www.reddit.com/r/EthereumClassic/comments/88y77k/multigeth_a_goethereum_client_with_support_of/)）。

v1.8.4 版本随后于 2018-04-08 发布，列出了“实验性的 Ethereum Classic 网络支持”（[GitHub](https://github.com/multi-geth/multi-geth/releases/tag/v1.8.4)）。项目的 README 将 Code Shelter、[[godel-labs]] 和 [[wei-tang]] 列为维护者（[GitHub](https://github.com/multi-geth/multi-geth)）。

2020-03-05，[[etc-core]] 写道，它“在过去一年”一直维护 Multi-Geth，现在则维护 [[core-geth]]，即“一个正与 Multi-Geth 分道发展的客户端”。它请“使用我们 Multi-Geth 版本的用户迁移到 Core-Geth”（[ETC Core](https://medium.com/etc-core/core-geth-a-distribution-of-go-ethereum-with-many-flavors-a80fc29ca17a)）。Multi-Geth 的 README 现在称其维护者“做出了弃用 ETC 支持的艰难决定”（[GitHub](https://github.com/multi-geth/multi-geth)），见 [[openethereum-drops-etc]]。
