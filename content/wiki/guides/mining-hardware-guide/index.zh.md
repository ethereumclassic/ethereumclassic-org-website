---
title: "挖矿硬件指南"
summary: "用 Etchash（Ethash 的 ECIP-1099 变体）挖 ETC 所需的硬件，涵盖 GPU 显存与 DAG，以及支持 Etchash 的 ASIC。"
translation: machine
---

Ethereum 在 2022-09-15 转向权益证明之前所用的挖矿硬件和软件，同样可以用来挖 Ethereum Classic。开始挖矿时，把它们指向支持 Ethereum Classic 的[矿池](/mining-pools/)即可。

## Etchash

Ethereum Classic 的挖矿算法就是 Ethereum 的 Ethash，只做了一处小改动。2020 年末，ETC 在 [Thanos 升级](/blog/2020-11-27-thanos-hard-fork-upgrade/)中实施了 [ECIP-1099](https://ecips.ethereumclassic.org/ECIPs/ecip-1099)，把 Ethash 变成了后来所称的 Etchash。

DAG 是矿工保存在显存中的数据集，会随着链的增长而变大。2020 年，Ethereum 的 DAG 超过了 4 GB，4 GB 显存的 GPU 再也无法挖 ETH。Ethereum Classic 做出这一改动，让这些显卡在此后几年里还能继续挖 ETC。

## 硬件要求

能够盈利地挖 Ethereum Classic 的硬件主要有两类。

### GPU

挖 Ethereum Classic 最好的显卡，是单位算力功耗最低的那些。显卡的显存还必须大于 DAG，而 DAG 在 2026-10-27 为 4.34 GB，因此 4 GB 显卡已经不能用了。选购 GPU 之前，请查找关于 Etchash 挖矿的评测。你可以在网上搜索“[当前年份] 挖 Ethereum Classic 最佳 GPU”获取建议，也可以访问 [[whattomine|WhatToMine]]（[GPU 币种列表](https://whattomine.com/coins?e4g=true)）了解更多信息。

### ASIC

ASIC 即专用集成电路，是专门制造的芯片，顾名思义，只用于挖某一种特定算法。由于 DAG 对显存的要求很高，Ethash 起初相当抗 ASIC。但和所有能盈利的算法一样，随着时间推移，为 Ethash 制造 ASIC 的动力越来越大，这类 ASIC 最终也确实上市了。

市面上有多款可挖 Ethereum Classic 的 ASIC 矿机，可以在网上搜索“Ethash ASIC Miners”找到，并查看厂商的规格说明，确认是否支持 Etchash。

## 支持

如需 ETC 社区其他矿工的进一步帮助和指导，可以到 [Discord](/channels/) 的 #mining 频道提问。

## 2026 年的 DAG 大小

[[ecip-1099]] 在 [[thanos]] 升级中，于区块 11,700,000 把 epoch 长度从 30,000 个区块加倍到 60,000 个区块，使 DAG 减半并放慢了增长。该提案预计 4 GB 显卡还能再挖三年。2026-10-27，[minerstat](https://minerstat.com/dag-size-calculator) 显示 Etchash 的 DAG 在 epoch 427 为 4.34 GB。它估计 DAG 将在 2032-04-09 超过 6 GB。
