---
title: 上海 DoS 攻击波及 ETC
summary: 自 2016-09-22 起，利用 EXTCODESIZE 等定价过低操作码的垃圾交易先后拖慢了 Ethereum 和 ETC，直到 ETC 于 2016-10-25 通过首次硬分叉为它们重新定价。
caption: 针对廉价操作码的垃圾交易使两条链上的节点停滞。
translation: machine
---

2016-09-22，Ethereum 基金会的 [[jeffrey-wilcke]] 告诉矿工“网络正在遭受攻击。”攻击交易每个区块调用 EXTCODESIZE 操作码约 50,000 次。它消耗的 gas 很少，却迫使节点从磁盘读取状态，因此一些区块要花很长时间处理（[Ethereum Foundation](https://blog.ethereum.org/2016/09/22/ethereum-network-currently-undergoing-dos-attack)）。[[christian-seberino]] 写道，攻击始于上海开发者大会前后，持续了数周，利用了 EXTCODESIZE、EXTCODECOPY、BALANCE、SLOAD、CALL 和 SUICIDE 等定价过低的指令，ETC 最终也遭到同样方式的攻击（[ethereumclassic.org](https://ethereumclassic.org/blog/2016-10-13-denial-of-service)）。

[[arvicco]] 在 2016-10-17 写道，过去一周两个网络都被弄得“几乎无法使用”。同步变慢甚至停止，有效交易要等很久才能打包进区块，Parity 和 Geth 全节点崩溃。客户端修复“能做的有限”，因此 ETC 需要一次硬分叉为这些操作重新定价，而 Ethereum 为自己的分叉 [[tangerine-whistle]] 选定了区块 2,463,000（[ethereumclassic.org](https://ethereumclassic.org/blog/2016-10-17-gas-reprice-hard-fork)）。

ETC 的分叉 [[gas-reprice]] 在区块 2,500,000 启用，该区块于 2016-10-25 04:06 UTC 挖出（[Blockscout](https://etc.blockscout.com/block/2500000)）。项目博客报告称没有出现网络分裂（[ethereumclassic.org](https://ethereumclassic.org/blog/2016-10-17-gas-reprice-hard-fork)）。
