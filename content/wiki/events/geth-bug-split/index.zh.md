---
title: Geth 漏洞导致 ETC 链分裂
summary: 2021-09-03，一周前曾使 Ethereum 分裂的 go-ethereum 共识漏洞又使 Ethereum Classic 分裂，未打补丁的 Core-Geth v1.12.0 节点和约 20% 的算力停留在错误的链上。
caption: Geth 漏洞利用使未打补丁的 Core-Geth 节点落在少数链上。
translation: machine
---

Geth EVM 中的一个内存损坏漏洞 CVE-2021-39137，使存在漏洞的节点对一笔特制交易计算出不同的状态根。2021-08-27，它在 Ethereum 的区块 13107518 被利用，分裂出一条少数链（[GitHub advisory](https://github.com/advisories/GHSA-9856-9gg9-qcmq)，[AMBCrypto](https://ambcrypto.com/after-ethereum-it-was-ethereum-classics-turn-to-survive-the-geth-exploit/)）。[[core-geth]] 当天在 v1.12.1 中发布了修复，该版本“修复了一个影响所有受支持网络的严重安全漏洞”（[Core-Geth](https://github.com/etclabscore/core-geth/releases/tag/v1.12.1)）。其拉取请求称，这一改动“修复了导致主网分裂的 EVM 问题”（[Core-Geth](https://github.com/etclabscore/core-geth/pull/407)）。

2021-09-03，该漏洞利用波及 Ethereum Classic。[[stevan-lohja]] 写道“ETC 主网约 20% 的算力掉线了”，他认为这部分是仍在使用未打补丁的 Core-Geth v1.12.0 的矿工和矿池。Core-Geth 运营者必须升级到 v1.12.1 或更高版本。Hyperledger Besu 运营者则不必，因为“该漏洞仅存在于 Go-Ethereum 发行版”。[[blockscout]]、Ethercluster 和 [[expedition-explorer]] 留在了正确的链上，该文的一则更新称，网络“在 Geth 漏洞利用出现后 48 小时内恢复”（[Stevan Lohja](https://medium.com/@stevanlohja/ethereum-classic-chain-split-announcement-sept-03-2021-e5168e752305)）。每日发行量降至 20.3k ETC，为两个月来最低（[AMBCrypto](https://ambcrypto.com/after-ethereum-it-was-ethereum-classics-turn-to-survive-the-geth-exploit/)）。
