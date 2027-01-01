---
title: Geth 和 Parity 发布面向 ETC 的版本
summary: 2016-07-27，go-ethereum 的 ethereumproject 分支发布了移除 The DAO 代码的 Ethereum Classic 1.4.10；2016-07-31，Parity 1.2.3 修复了两条链上的网络稳定性问题。
caption: 面向 ETC 的 Geth 1.4.10 发布，Parity 1.2.3 紧随其后。
translation: machine
---

2016-07-27 19:41 UTC，go-ethereum 的 ethereumproject 分支发布了 Ethereum Classic 1.4.10（标签 `6aaf5f3`），这是一个“专用于 Ethereum Classic 网络的 Geth 1.4.10 构建”。它“移除了全部 The DAO 代码”，无需额外参数。它通过将首个分歧区块的哈希加入 BadHash 映射来避开分叉链，并由四名志愿者运行其引导节点。Classic 版 Mist 钱包随后推出（[GitHub](https://github.com/ethereumproject/go-ethereum/releases/tag/6aaf5f3)）。

Ethcore（[[parity-technologies]]）已于 2016-07-16 在 Parity 1.2.2 中默认启用 [[dao-fork]]（[Parity 更新日志](https://github.com/openethereum/openethereum/blob/v2.0.0/docs/CHANGELOG-1.2.md)）。CoinDesk 于 2016-07-24 报道，Gavin Wood 在 Twitter 上表示 Ethcore 正在开发支持 Ethereum Classic 的 Parity 版本（[CoinDesk](http://www.coindesk.com/ethereum-hard-fork-creates-competing-currencies-support-ethereum-classic-rises/)）。2016-07-31，补丁版本 Parity 1.2.3 发布，“解决了 Ethereum HF 链和 Ethereum classic 链上的网络稳定性问题”，并改动了 tracing API（[Parity 更新日志](https://github.com/openethereum/openethereum/blob/v2.0.0/docs/CHANGELOG-1.2.md)、[GitHub](https://github.com/openethereum/openethereum/releases/tag/v1.2.3)）。
