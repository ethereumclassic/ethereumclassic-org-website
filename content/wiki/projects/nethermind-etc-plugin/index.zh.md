---
summary: 为 Nethermind 客户端添加 ETC 主网（链 61）和 Mordor 支持的插件，用 --config classic 运行。
translation: machine
---

Netc 即 Nethermind ETC Plugin。它让用 C# 编写的 Ethereum 客户端 [Nethermind](https://github.com/NethermindEth/nethermind) 支持 Ethereum Classic 和 Mordor 的规则。每个版本都提供单独的插件，以及附带 Nethermind 的 Linux、macOS 和 Windows 打包版。

v2.3.0.2 版本于 2026-12-09 发布，基于 Nethermind 2.3.0 构建。它修复了 ETC 主网上的两个共识错误，发布说明建议所有主网节点升级。`classic` 和 `mordor` 配置使用 snap 同步，并在 127.0.0.1:8545 提供 JSON-RPC。

矿工通过 `eth_getWork` 和 `eth_submitWork` 连接。Wasp（[ECIP-1132](https://ecips.ethereumclassic.org/ECIPs/ecip-1132)）的规则位于 `forks/wasp` 分支，尚未包含在任何版本中。相关命令见[PQAI 页面](/pqai/#nethermind-etc-plugin)。
