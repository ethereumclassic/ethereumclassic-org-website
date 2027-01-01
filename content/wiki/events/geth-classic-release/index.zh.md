---
title: Geth Classic 发布
summary: 2026-07-04，Geth Classic v1.17.3-etc.1 发布，这是一款新 ETC 客户端的首个稳定版本，该客户端是上游 go-ethereum 的最小化工作量证明分叉。
caption: 从上游 go-ethereum 分叉而来的新 ETC 客户端。
translation: machine
---

[[geth-classic]] v1.17.3-etc.1 于 2026-07-04 22:35 UTC 发布，是该项目首个未标记为预发布的版本。此前 v1.16.8-etc.1 预发布版于 2026-03-31 推出，v1.17.4-etc.1 随后于 2026-08-02 发布（[releases](https://github.com/go-ethereum-classic/go-ethereum-classic/releases)）。

[[diego-ll]] 于 2026-06-26 在 [[community-call-55]] 上介绍了这款客户端。他称它是上游 go-ethereum 的一个全新分叉，在选定版本之上只有“九个左右”的提交，重新加入了工作量证明以及货币政策、硬分叉启用区块等 ETC 特有内容，并以 [[core-geth]] 作为基准依据。go-ethereum 在 The Merge 之后删除的工作量证明代码必须重新恢复，才能在现代架构上编译。他说，core-geth 今后可以逐步停用，由 Geth Classic 取代，但他会继续维护 core-geth，不会强迫任何人迁移。当时正在测试从 core-geth 到 Geth Classic 的单向数据库迁移（[Community Call 55](https://github.com/ethereumclassic/community-calls/blob/main/calls/20260626_055.md)）。
