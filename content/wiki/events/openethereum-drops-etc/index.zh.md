---
title: OpenEthereum 和 Multi-Geth 放弃支持 ETC
summary: 2020-07-16，OpenEthereum 合并了一个移除 Ethereum Classic 的拉取请求，Multi-Geth 于 2020-07-31 将其移除，可跟进未来 ETC 分叉的客户端只剩 Core-Geth 和 Besu。
caption: 运行多数 ETC 节点的两款客户端退出该链。
translation: machine
---

OpenEthereum 开发者 vorot93 于 2020-07-15 提交了“Remove Ethereum Classic”，理由是“来自 ETC 利益相关者的持续负面宣传”，结尾写道“也许是时候离婚了。”[[wei-tang]] 当天批准了它，并补充说 Multi-Geth 中的 ETC 支持“也正在弃用过程中”。Georgi87 批准它，是为了让 Gnosis 能“把我们的开发精力集中在 Ethereum 主网上”，该请求于 2020-07-16 16:54 UTC 合并。[[bob-summerwill]] 回复称该代码库“仍被 ETC 上近 50% 的终端用户使用”，并称 Cooperative 将推荐 [[core-geth]] 和 Hyperledger Besu（[GitHub](https://github.com/openethereum/parity-ethereum/pull/11821)）。OpenEthereum 于 2020-07-21 在 X 上公布了此事（[OpenEthereum](https://x.com/OpenEthereumOrg/status/1285555754775322626)）。

CoinDesk 统计有 615 个 ETC 节点，其中 OpenEthereum 占 294 个，Multi-Geth 占 131 个，因此有 425 个将无法跟进未来的分叉。Besu 有 3 个，Core-Geth 有 187 个（[CoinDesk](https://www.coindesk.com/tech/2020/07/20/openethereum-supported-50-of-ethereum-classic-nodes-now-its-leaving-the-project)）。Multi-Geth v1.9.18 于 2020-07-31 移除了 ETC，称 Ethereum Classic 在 Phoenix 中“违背了其不可篡改性这一核心原则”，并指出“社区毒性过重”（[GitHub](https://github.com/multi-geth/multi-geth/releases/tag/v1.9.18)）。[[attack-2020-08-a]]于同一天开始。OpenEthereum v3.1.0 于 2020-11-03 从代码中移除了 Classic（[GitHub](https://github.com/openethereum/openethereum/releases/tag/v3.1.0)）。
