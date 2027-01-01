---
title: Carbonvote 决定硬分叉默认选项
summary: 2016-07-16 在区块 1,894,000 统计的一次 Carbonvote 持币投票中，约 396 万 ETH 支持 The DAO 硬分叉，58 万 ETH 反对，Geth 据此将分叉设为默认选项。
caption: 一次持币投票使 The DAO 分叉默认开启。
translation: machine
---

2016-07-15，[[jeffrey-wilcke]] 在 [[ethereum-foundation]] 博客上写道，“社区工具 carbonvote 将用于设定 Geth 的默认分叉选项”，票数在区块 1894000 统计（[Ethereum Foundation](https://blog.ethereum.org/2016/07/15/to-fork-or-not-to-fork/)）。分叉将遵循 Christoph Jentzsch 2016-07-14 的规范，即在区块 1920000 将 The DAO 及其子 DAO 中的 ether 转入一个提款合约（[Slock.it](https://blog.slock.it/hard-fork-specification-24b889e70703)）。持币者通过向 YES 或 NO 地址发送一笔 0 ETH 的交易来投票，发送地址中的全部 ether 都计入票数（[Carbonvote](http://www.carbonvote.com/)）。

区块 1894000 于 2016-07-16 06:20 UTC 挖出（[Blockscout](https://etc.blockscout.com/block/1894000)）。Carbonvote 显示 YES 为 3,964,371 ETH，NO 为 577,899 ETH（[Carbonvote](http://www.carbonvote.com/)）。Wikipedia 称投票率为 82,054,716 ETH 供应量的 5.5%，其中 87% 赞成，且赞成票中有四分之一来自单一地址（[Wikipedia](https://en.wikipedia.org/wiki/Ethereum_Classic)）。当天 16:31 UTC 发布的 Geth 1.4.10 在用户未做选择时会“按多数投票结果默认支持分叉”（[GitHub](https://github.com/ethereum/go-ethereum/releases/tag/v1.4.10)）。Parity 1.2.2 随后于 17:03 UTC 发布，硬分叉“默认启用”（[GitHub](https://github.com/openethereum/parity-ethereum/releases/tag/v1.2.2)）。

ETC 项目的创始帖称这是一场“刻意低调隐藏、偏向分叉”的投票，并将结果解读为有 19% 的持币者反对（[ethereumclassic.org](https://ethereumclassic.org/blog/2016-07-15-start-ethereum-classic-project/)）。四天后，分叉作为 [[dao-fork]] 执行。
