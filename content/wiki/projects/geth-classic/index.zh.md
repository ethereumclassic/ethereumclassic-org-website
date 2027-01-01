---
summary: Diego LL 开发的 Go 语言 ETC 客户端，跟随上游 go-ethereum，并增加对 ETC 主网（--classic）和 Mordor 的原生支持。
translation: machine
---

Getc 是 Go Ethereum Classic 的简称，是 [go-ethereum](https://github.com/ethereum/go-ethereum) 的分叉，跟随其当前版本并添加 Ethereum Classic 和 Mordor 的规则。[[diego-ll]] 同时维护它和 [[core-geth]]，后者基于较旧的 go-ethereum。2016 年至 2019 年的 Classic Geth 版本出自一个更早的、独立的分叉。

v1.17.12-etc.1 版本于 2026-12-23 发布，支持 Linux、macOS 和 Windows。它在挖矿时以 800 万的区块 gas 上限为目标，并添加了 `trace_` API。共识规则没有变化。

它可以打开 Core-Geth 以默认设置创建的数据目录而无需重新同步，但首次启动会改写已存储的设置，因此请先备份该目录。请设置 `--datadir`，因为默认文件夹与普通 Geth 使用的相同。Wasp（[ECIP-1132](https://ecips.ethereumclassic.org/ECIPs/ecip-1132)）的规则位于 `forks/wasp` 分支，尚未包含在任何版本中。相关命令见[PQAI 页面](/pqai/#geth-classic)。
