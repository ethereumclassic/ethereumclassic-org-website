---
title: Hyperledger Besu 加入 ETC 支持
summary: 2019-11-08 至 2019-11-15 期间，Hyperledger Besu 合并了 ChainSafe 为 Ethereum Classic 提交的四个拉取请求，并于 2019-11-20 在 Besu 1.3.5 中发布。
caption: 这款 Java 客户端合并了 ChainSafe 的 ETC 支持。
translation: machine
---

2019-09-10，[[bob-summerwill]] 宣布 [[etc-cooperative]] 正在“资助 ChainSafe 为 Hyperledger Besu 代码库实现 Ethereum Classic 支持”（[Bob Summerwill](https://medium.com/@bobsummerwill/etc-support-in-hyperledger-besu-d70551830a24)）。代码来自 Edward Mack，位于 [[chainsafe]] 的各个分支上。2019-11-08 合并的 PR 176 增加了“读取 classic 网络和 kotti 测试网络的配置”，以及一个针对 The DAO 分叉区块的对等节点验证器（[PR 176](https://github.com/besu-eth/besu/pull/176)）。随后是 ETC 的各次分叉。[[die-hard|DieHard]]（ECIP-1010 和 ECIP-1015）于 2019-11-12 合并（[PR 177](https://github.com/besu-eth/besu/pull/177)），包含 ECIP-1017 货币政策的 [[gotham]] 于 2019-11-13 合并（[PR 178](https://github.com/besu-eth/besu/pull/178)），[[atlantis]] 于 2019-11-15 合并（[PR 179](https://github.com/besu-eth/besu/pull/179)）。

2019-11-20 发布的 Besu 1.3.5 列出了这四项，并写道“感谢 edwardmack”（[版本发布](https://github.com/besu-eth/besu/releases/tag/1.3.5)）。[[donald-mcintyre]] 后来写道：“ETC Cooperative 资助了将 ETC 支持整合进 Hyperledger Besu 主干软件的工作，因此它不像 Core Geth 那样是主干的下游版本”（[ethereumclassic.org](https://ethereumclassic.org/blog/2023-01-10-hyperledger-besu-explained)）。
