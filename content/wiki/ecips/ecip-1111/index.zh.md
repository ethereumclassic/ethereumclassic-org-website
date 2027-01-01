---
title: 基础费用市场与重定向
summary: Olympia 的核心 ECIP。它将在 ETC 上启用 EIP-1559 和 EIP-3198，并将基础费用记入一个固定的金库地址，而不是销毁。
translation: machine
---

[[cody-burns]] 和 [[chris-mercer]] 于 2025-07-04 创建了 ECIP-1111，它是 Olympia 系列 ECIP 中的第一个。ETC 博客在同一天将这些提案公开征求社区评审。

该 ECIP 采用了 Ethereum [[london]] 升级中的 EIP-1559 费用市场和 BASEFEE 操作码（0x48）。Ethereum 销毁基础费用，而 ECIP-1111 将其记入一个写在各客户端链配置中的 `SOVEREIGNTY_VAULT` 地址，因此更改该地址需要再进行一次硬分叉。记账发生在每笔交易的状态转换内部，直接写入余额，不执行任何合约代码。[[ecip-1017]] 规定的区块奖励和付给矿工的优先费小费保持不变。

基础费用在分叉区块处以 1 gwei 起步，此后每个区块还适用一个独立的 1 gwei 永久下限。金库账户本身由 [[ecip-1112]] 规定。将基础费用分给矿工的替代方案是 [[ecip-1116]] 和 [[ecip-1120]]。Mordor 和主网的启用区块待定，该 ECIP 是一份草案。
