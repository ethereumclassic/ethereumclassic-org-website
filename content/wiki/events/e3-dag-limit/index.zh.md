---
title: DAG 增长使 Antminer E3 从 ETC 掉队
summary: 自 2020-02-21 ETC 进入 Ethash 第 328 个 epoch（DAG 约 3.56 GB）起，Bitmain 的 4 GB Antminer E3 在 ETC 上的算力从约 180 MH/s 降至 30 MH/s，直到 2020-03-17 推出新固件。
caption: DAG 超出了 Antminer E3 的 4 GB 内存。
translation: machine
---

[[2miners]] 自 2020-02-21 星期五起陆续收到其 ETC 矿池上 [[antminer-e3|Antminer E3]] 矿机变慢的报告。这些机器标称 180 MH/s，用户看到的却是 30 MH/s，并且“全世界所有 Ethereum Classic (ETC) 矿池都报告了同样的算力下降”，而 ETH 挖矿未受影响。当时 ETC 处于第 328 个 epoch，ETH 处于第 318 个。Bitmain 客服回复称“E3 矿机是一块 4G 显卡”，其“DDR 容量已达上限”（[2Miners](https://2miners.com/blog/antminer-e3-stops-mining-ethereum-classic-just-over-a-month-remaining-for-ethereum/)）。每个 epoch 为 30,000 个区块，第 328 个 epoch 从区块 9,840,000 开始，该区块于 2020-02-21 22:41 UTC 挖出（[Blockscout](https://etc.blockscout.com/block/9840000)）。CoinGeek 估计 ETC 的 DAG 为 3.56 GB，而 Ethereum 上为 3.48 GB（[CoinGeek](https://coingeek.com/memory-limitations-prompt-bitmain-antminer-e3-to-halt-etc-support/)）。

[[bitmain]] 于 2020-03-17 发布了新固件，2Miners 测试后发现 E3 可以重新挖 ETC（[2Miners](https://2miners.com/blog/antminer-e3-stops-mining-ethereum-classic-just-over-a-month-remaining-for-ethereum/)）。Cointelegraph 报道称，Bitmain 2020-03-30 的一篇博客文章说，该固件扩大了 DDR 内存的使用，并给出 E3 的最终大致区块高度为 11,400,000，使它能在 Ether 上一直挖到 2020 年 10 月左右（[Cointelegraph](https://cointelegraph.com/news/bitmains-antminer-e3-to-continue-mining-ether-with-new-update)）。

2020 年 9 月，[[ecip-1099]] 提议将 epoch 长度从 30,000 个区块翻倍至 60,000 个区块，理由是“4GB GPU 正在被淘汰”。它将主网启用定在区块 11,700,000（[ECIP-1099](https://ecips.ethereumclassic.org/ECIPs/ecip-1099)），即 [[thanos]] 升级。
