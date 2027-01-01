---
title: 向矿工发放奖励的基础费用市场
summary: 面向 ETC 的 EIP-1559 费用市场，将基础费用在后续区块中支付给矿工，不销毁、不设国库、不使用智能合约。
translation: machine
---

[[istora-mandiri]] 和 [[diego-ll]] 于 2025-12-04 创建了 ECIP-1120，它于 2026-01-12 通过 [pull request 547](https://github.com/ethereumclassic/ECIPs/pull/547) 作为草案合并进 ECIPs 代码库。它采用 [[london]] 中的 EIP-1559 基础费用市场，提供可选用的 Type 2 交易和 BASEFEE 操作码，传统交易照常可用。

基础费用不被销毁，每个区块向其矿工支付此前一个区块窗口内所收基础费用的一部分。这是 Tim Roughgarden 在其 EIP-1559 分析中所描述的平滑机制的一种形式。矿工仍然获得 [[ecip-1017]] 规定的区块补贴和优先费。

暂定参数为 gas 目标 8,000,000、起始基础费用 1 gwei、弹性乘数 4（gas 上限 32,000,000），以及均匀分布的 64 个区块回溯窗口。该 ECIP 表示，这些数值需经客户端实现和测试后才能最终确定，相关研究在 [ecip1120.dev](https://ecip1120.dev) 上跟踪。它是作为 [[ecip-1111]] 国库模式的替代方案提出的。
