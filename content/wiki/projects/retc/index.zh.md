---
summary: 面向 Ethereum Classic 和 Mordor 的 Rust 客户端，基于未经修改的上游 Reth，自带工作量证明同步、挖矿和 ETC 规则。
translation: machine
---

Retc 在用 Rust 编写的 Ethereum 客户端 [Reth](https://github.com/paradigmxyz/reth) 上运行 Ethereum Classic 和 Mordor。Reth 没有工作量证明，因此 Retc 自带同步、Etchash 校验和挖矿功能，Reth 的代码保持原样。它以 Apache 2.0 和 MIT 许可证提供。

项目方称这是新代码，应视为实验性软件。首个版本 v0.1.0 于 2026-12-31 发布，提供适用于 Linux 和搭载 Apple 芯片的 Mac 的二进制文件。从源码构建需要 Rust 1.100 或更高版本。它没有 snap 同步。节点要么从创世开始重放整条链，要么通过 `retc download` 从项目发布的快照开始。

矿工通过 `eth_getWork` 和 `eth_submitWork` 连接。Wasp（[ECIP-1132](https://ecips.ethereumclassic.org/ECIPs/ecip-1132)）的规则位于 `forks/wasp` 分支。相关命令见[PQAI 页面](/pqai/#retc)。
