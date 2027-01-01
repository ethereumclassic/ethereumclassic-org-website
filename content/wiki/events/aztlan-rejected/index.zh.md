---
title: Aztlán 升级被放弃
summary: 2020-02-26，一场核心开发者电话会在 EIP-2200 问题导致两个测试网损坏后，同意否决 Aztlán、其 Phoenix 修复以及一个测试网补丁，并从零开始编写 Phoenix。
caption: EIP-2200 漏洞葬送 Aztlán，Phoenix 从头再来。
translation: machine
---

Aztlán（[[ecip-1061]]）将 EIP-2200 带到了 ETC，但不含 EIP-1884，并已在 [[mordor|Mordor]] 和 [[kotti|Kotti]] 测试网上线。随后修复层层叠加。2020-02-20，[[meowsbits]] 梳理了事件的来龙去脉。[[ecip-1078]] 将 EIP-2200 换成了 EIP-1283 和 EIP-1706，Greg 认为 go-ethereum、Multi-Geth 和 Parity 中的 EIP-2200 实现有误，客户端打了补丁，而这一修复“会破坏 Kotti 和 Mordor”，于是 [[ecip-1086]] 提议为测试网设一项豁免（[meowsbits](https://gist.github.com/meowsbits/ddf54e7cb225e7f89b3ed0b7d92b8a37)）。

> 所以现在，实际上没人确切知道 EIP2200 原本应该做什么

2020-02-21，[[talha-cross]] 提交拉取请求，要求“出于安全和稳定性考虑”否决这三项提案，“并继续从零编写一份 phoenix 提案”（[GitHub](https://github.com/ethereumclassic/ECIPs/pull/297)）。电话会于 2020-02-26 13:00 UTC 在 Discord 上召开（[ethereumclassic.org](https://ethereumclassic.org/blog/2020-02-26-core-devs-call-phoenix-upgrade-from-scratch/)）。会议记录显示“对否决 aztlan (1061)、phoenix 修复 (1078) 和测试网修复 (1086) 达成普遍一致”，对将 [[ecip-1088]] 移入最后征询阶段达成粗略共识，测试网则“回退到 agharta 链”（[GitHub](https://github.com/ethereumclassic/ECIPs/issues/298)）。[[yaz-khoury]] 于 15:16 UTC 合并了否决决定（[GitHub](https://github.com/ethereumclassic/ECIPs/pull/297)）。新的 [[phoenix]] 分叉后来定于主网区块 10,500,839（[GitHub](https://github.com/ethereumclassic/ECIPs/issues/298)）。
