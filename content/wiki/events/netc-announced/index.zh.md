---
title: Netc 亮相
summary: 2026-03-06，Community Call 47 介绍了 Netc，即 Diego LL 开发的插件，可让 Nethermind 客户端运行 Ethereum Classic 和 Mordor。
aliases: [Nethermind ETC 插件发布]
caption: 在 Nethermind 上运行 ETC 的插件。
translation: machine
---

Netc 是 [[nethermind-etc-plugin|Nethermind ETC 插件]]的简称，它让 [[nethermind]] 客户端掌握 Ethereum Classic 和 [[mordor]]的规则。[[diego-ll]] 无法参加 2026-03-06 的 [[community-call-47]]，于是为议程发来了一份进展更新，其中介绍了该插件。

> 功能完整的插件，支持 ETC 主网和 Mordor，具备 Ethash PoW、ECIP-1017 奖励、本地/远程挖矿和 MESS 人工最终性。

这份更新将它与一个 Besu 插件并列，作为[多客户端策略](https://github.com/ethereumclassic/community-calls/blob/main/calls/20260306_047.md)的一部分。两者都将 ETC 规则放在客户端自身代码之外，使 ETC 能以较少的工作量跟进各客户端的新版本。此前一天，Besu 发布了 26.2.0 版本，其中已不含内置的 ETC 支持（[[besu-drops-etc]]）。

Netc 这个名称是后来才有的。[Community Call 65](https://github.com/ethereumclassic/community-calls/blob/main/calls/20261228_065.md) 的议程用它指代 Wasp 开发网上的这个插件。
