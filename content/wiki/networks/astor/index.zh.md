---
title: Astor 测试网
summary: 用于 Keccak-256 工作量证明（ECIP-1049 提议的挖矿变更）的实验性测试网，链 ID 为 212，自 2021 年起存在于 Hyperledger Besu 中，直到 Besu 于 2023 年将其移除。
translation: machine
---

Astor 是一个用 Keccak-256（SHA3）代替 Ethash 挖矿的测试网，这一变更由 [[ecip-1049]] 提出。[Mordor 发布文章](https://ethereumclassic.org/blog/2019-10-04-mordor-testnet-launch)将它列入 2019 年的 ETC 测试网。

> 2019 年创世，SHA3 工作量证明，无客户端支持，实验性测试网

Hyperledger Besu 于 2021-03-14 添加了 Astor 配置，链 ID 为 212，ECIP-1049 自创世区块起启用（[Besu PR 2017](https://github.com/besu-eth/besu/pull/2017)）。一个用于 Keccak 挖矿的 Core-Geth pull request 带有网络 ID 和链 ID 均为 212 的 Astor 配置，最后未合并即被关闭（[Core-Geth PR 369](https://github.com/etclabscore/core-geth/pull/369)）。2022-02-23 核心开发者会议的记录这样描述当时的进展。

> Besu 中已经集成了对 Astor 的支持。core-Geth 有一个 pull request（并且已在 Astor 上成功挖出区块），但需要一些架构调整，才能干净到可以合并。

Besu 在 23.1.0 中将 Astor 与 Ropsten、Kiln 和 Shandong 一起移除，该变更于 2023-01-02 合并。其更新日志称它们是已弃用的网络，现在需要用户自行提供创世文件（[Besu PR 4869](https://github.com/besu-eth/besu/pull/4869)）。ECIP-1049 于 2022-05-20 撤回，未能进入主网，ethereum-lists 注册表现在将链 ID 212 分配给一个无关的网络（[eip155-212](https://github.com/ethereum-lists/chains/blob/master/_data/chains/eip155-212.json)）。
