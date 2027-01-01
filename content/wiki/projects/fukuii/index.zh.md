---
summary: Chippr Robotics 的 Scala 3 执行客户端，是 IOHK Mantis 的延续，以 Etchash 工作量证明原生运行 Ethereum Classic 和 Mordor。
translation: machine
---

Fukuii 延续了 Mantis，即 Input Output 为 Ethereum Classic 编写的 Scala 客户端。[[chippr-robotics]] 负责维护。它是一套独立的代码库，并非基于 go-ethereum、Reth、Nethermind 或 Besu 构建，在 Java 25 或更高版本上运行。

1.0.0 版本于 2026-12-28 发布。它以新的布局存储链数据，因此运行过早期版本的节点需要重新同步一次。Ethereum Classic 和 Mordor 默认开启 SNAP 同步。该版本包含 [ECIP-1132](https://ecips.ethereumclassic.org/ECIPs/ecip-1132) 的 Wasp 规则，但处于关闭状态，两个网络均未设定启用区块。节点在分叉前需要升级到之后的版本。

JSON-RPC 监听 127.0.0.1:8546，而不是大多数其他客户端使用的 8545。矿工可以通过 Stratum 连接到节点，该功能默认关闭，需在配置中开启。项目发布 tarball、zip、Java 归档、Ubuntu 软件包、Windows 安装程序和签名的容器镜像。相关命令见[PQAI 页面](/pqai/#fukuii)。
