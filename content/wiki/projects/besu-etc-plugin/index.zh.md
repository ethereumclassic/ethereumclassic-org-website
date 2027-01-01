---
summary: 为 Hyperledger Besu 添加 Ethereum Classic 协议规则的插件，使 Besu 能够同步和验证 ETC。
translation: machine
---

Betc 即 Besu ETC Plugin。它将 Ethereum Classic 和 Mordor 的规则添加到用 Java 编写的 Ethereum 客户端 [Besu](https://github.com/hyperledger/besu) 中。它需要上游 Besu 所没有的扩展点，因此发布包中附带一个由 [besu-etc/besu](https://github.com/besu-etc/besu) 分叉版本构建的 Besu。

26.6.1-etc 版本发布于 2026-07-03，涵盖截至 Spiral 的规则。它基于 Besu 26.6.1 构建，这是 Besu 移除工作量证明之前的最后一个版本线。同一页面还有一个基于更新版 Besu、带有自有工作量证明校验的插件预发布版。两者都尚未支持 Wasp（[ECIP-1132](https://ecips.ethereumclassic.org/ECIPs/ecip-1132)）。
