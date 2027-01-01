---
title: Spiral EVM 与协议升级
summary: Spiral 硬分叉的 Meta ECIP，它于 2024-02-05 在区块 19,250,000 将 PUSH0 等 Shanghai EVM 改动引入 ETC。
translation: machine
---

Christos Ziogas、[[diego-ll]] 和 [[meowsbits]]（均属 [[etc-cooperative]]）于 2023-05-10 创建了 ECIP-1109。它采纳了 Ethereum [[shanghai]] 升级中的四项 EIP，即 EIP-3651（预热 COINBASE）、EIP-3855（PUSH0 操作码）、EIP-3860（对 initcode 设置大小限制并计量 gas）和 EIP-6049（SELFDESTRUCT 弃用声明）。

它没有纳入依赖权益证明的 EIP-4399（PREVRANDAO）和 EIP-4895（信标链提款）。在 ETC 上，0x44 操作码继续返回区块难度。

Mordor 于 2023 年 11 月在区块 9,957,000 启用了这些改动。主网随后于 2024-02-05 01:37 UTC 在区块 19,250,000 启用，支持它的版本是 [[core-geth]] v1.12.17。MESS 依据 [[ecip-1110]] 在同一区块关闭。该 ECIP 状态为 Final。
