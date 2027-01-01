---
title: Phoenix EVM 与协议升级（“Aztlán 修复”）
summary: 一个 2020 年被否决的 Aztlán 补丁，拟用 EIP-1283 加 EIP-1706 替换 EIP-2200 并添加 SELFBALANCE，在主网上与 ECIP-1061 一同启用。
translation: machine
---

Bob Summerwill（[[bob-summerwill]]）于 2020-01-19 撰写了 ECIP-1078，此前 Wei Tang 在实现 [[ecip-1061]] 时发现 Aztlán 的文本与 2019-11-27 核心开发者电话会达成的结论不一致。它会在硬分叉区块停用 EIP-2200，启用 EIP-1283 和 EIP-1706，并添加 [[ecip-1080]] 中的 SELFBALANCE 操作码。拟定区块为 Mordor 上的 976,231、Kotti 上的 2,208,203 和主网上的 10,500,839，主网区块与 Aztlán 相同。

2020-02-05 的核心开发者电话会将它作为最可能的修复方案进行了讨论。测试网启用后暴露出客户端之间的不一致，2020-02-26 的电话会转而选择重新进行一次硬分叉，ECIP-1078 被否决，由 Phoenix（[[ecip-1088]]）取代。
