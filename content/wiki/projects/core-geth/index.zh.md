---
summary: "面向 Ethereum Classic 和 Mordor 测试网的 Go 客户端，是 go-ethereum 的下游项目，会合并上游版本，由 Diego LL 维护。"
translation: machine
---

Core-Geth 是 [go-ethereum](https://github.com/ethereum/go-ethereum) 的下游项目，保留了上游的 RPC、CLI 和存储结构，同时加入了 Ethereum Classic、Mordor 测试网和其他工作量证明链的配置。Ethereum Classic Core 于 2020-03-05 将其作为 go-ethereum 的一个发行版对外发布。2020-05-21，ETC Labs Core 发布了一份指南，帮助节点运营者从 Parity 迁移到 Core-Geth。

[[etc-cooperative]] 于 2021-12-22 宣布资助 Core-Geth 的开发。如今该客户端由 [[diego-ll]] 维护。版本从 `etclabscore/core-geth` 仓库发布，采用 LGPL-3.0 许可，提供 Linux、macOS、Windows 以及多个 ARM 平台的构建。截至撰写本文时，最新版本是 2026-08-14 发布的 v1.12.23，该版本向后移植了 go-ethereum 的 p2p 消息延迟解码。

该客户端支持 snap 和 full 两种同步模式，使用 `--gcmode archive` 可保留完整历史。[[ecip-1100]] 的正文将 `etclabscore/core-geth` 作为 MESS 的参考实现。

Wasp（[ECIP-1132](https://ecips.ethereumclassic.org/ECIPs/ecip-1132)）的开发工作在 `forks/wasp` 分支上进行，截至 2026-12-28 尚未包含在任何版本中。网络上的大多数节点运行 Core-Geth，另外四个客户端的命令见[PQAI 页面](/pqai/)。
