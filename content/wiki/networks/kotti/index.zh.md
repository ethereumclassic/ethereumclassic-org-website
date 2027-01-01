---
title: Kotti 测试网
summary: Ethereum Classic 已退役的 Clique 权威证明测试网，2018 年启动，2023 年 7 月从 Core-Geth 中移除。
translation: machine
---

Kotti 于 2018 年 12 月启动，是 Görli 测试网计划的一部分（[eth-classic/kotti](https://github.com/eth-classic/kotti)）。它使用 Clique 权威证明，被称为首个支持 EVM 的跨客户端 PoA 网络（[Mordor 发布文章](https://ethereumclassic.org/blog/2019-10-04-mordor-testnet-launch)）。它的代币是 Kotti Ether（KOT）。

ETC 硬分叉在进入主网之前会先在 Kotti 和 [[mordor]] 上启用。Core-Geth v1.12.4 于 2022 年 1 月将 Kotti 上的 Mystique 设在区块 5,578,000（[版本说明](https://github.com/etclabscore/core-geth/releases/tag/v1.12.4)）。

Core-Geth v1.12.13 于 2023-07-07 移除了对 Kotti 的支持（[版本发布](https://github.com/etclabscore/core-geth/releases/tag/v1.12.13)、[PR 552](https://github.com/etclabscore/core-geth/pull/552)）。版本说明建议仍在同步它的用户使用 v1.12.12，或使用导入了 Kotti 创世文件的 v1.12.13。ethereum-lists 链注册表将链 6 标记为已弃用，且没有 RPC 端点。
