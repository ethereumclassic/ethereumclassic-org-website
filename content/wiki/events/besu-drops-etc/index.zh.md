---
title: Besu 停止支持 Ethereum Classic
summary: 2026-03-05 发布的 Besu 26.2.0 移除了对 Ethereum Classic 和 Mordor 的支持，此前 2025-12-12 的 25.12.0 已将其与工作量证明一并弃用。
caption: Besu 26.2.0 移除 Classic 和 Mordor 支持。
translation: machine
---

Besu 的维护者于 2024-09-24 宣布，工作量证明共识已被“列为精简和弃用的对象”，并建议想保留它的人使用插件，同时表示“不承诺开发这些插件”（[LF Decentralized Trust](https://www.lfdecentralizedtrust.org/blog/sunsetting-tessera-and-simplifying-hyperledger-besu)）。2025-11-18，一个 issue 提出移除 ETC 主网（网络 ID 61）和 Mordor（网络 ID 7），其前提假设是“没有用户依赖 Besu 运行 Ethereum Classic 网络”（[issue 9460](https://github.com/besu-eth/besu/issues/9460)）。2025-12-12 的 25.12.0 版本将 Classic 和 Mordor 支持标记为已弃用（[25.12.0](https://github.com/besu-eth/besu/releases/tag/25.12.0)）。

移除工作于 2026-02-09 随拉取请求 9671 合并（[PR 9671](https://github.com/besu-eth/besu/pull/9671)）。2026-03-05 发布的 Besu 26.2.0 包含了这一改动，并在破坏性变更中列出“Besu 中的 ETC Classic 支持已移除。这包括所有与 ETC 相关的硬分叉，含 Mordor 和 Spiral”（[26.2.0](https://github.com/besu-eth/besu/releases/tag/26.2.0)）。Besu 自 2019 年起一直支持 ETC（[[besu-adds-etc]]）。

Besu 的 ETC 支持在 [[besu-etc-plugin]] 中得以延续，这款插件的首个稳定版本 26.6.1-etc 于 2026-07-03 发布，基于 Besu 26.6.1 构建（[besu-etc-plugin](https://github.com/besu-etc/besu-etc-plugin/releases/tag/26.6.1-etc)）。
