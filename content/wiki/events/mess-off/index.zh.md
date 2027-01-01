---
title: MESS 关闭
summary: ECIP-1110 在 Spiral 区块关闭了重组惩罚，理由是在可用于挖 ETC 的算力中，ETC 目前约占 85%。
aliases: [MESS 停用]
translation: machine
---

[[ecip-1110]] 在区块 19,250,000 关闭了 Core-Geth 中的 MESS（[[ecip-1100]]），该区块是 [[spiral]] 启用区块，于 2024-02-05 01:37 UTC 挖出（[Blockscout](https://etc.blockscout.com/block/19250000)）。Core-Geth v1.12.17 包含了这一改动。在 Mordor 测试网上，它于区块 10,400,000 生效。

该 ECIP 认为，MESS 是应对 Ethereum 庞大得多的工作量证明算力的权宜之计，而这一威胁在 Ethereum 于 2022 年转向权益证明后已经消失。它估计 ETC 目前占有“约 85% 的表观算力供给”，并称保留 MESS 的代价（包括遭受链分裂攻击的风险和合并上游代码的额外工作）“现在超过了它原本要缓解的风险”（[ECIP-1110](https://ecips.ethereumclassic.org/ECIPs/ecip-1110)）。
