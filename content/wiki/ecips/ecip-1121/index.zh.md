---
title: 执行层客户端规范对齐（Olympia 硬分叉）
summary: 一份草案，列出 ETC 客户端将采纳的 Cancun、Prague 和 Osaka 执行层 EIP，不包含费用市场、blob 和权益证明方面的改动。
translation: machine
---

ECIP-1121 创建于 2025-12-14，作者署名为“Ethereum Classic Community”。它自称是 Olympia 可选集（ECIP 1111 至 1120）在执行层的收尾配套。

它列出了 Ethereum [[cancun]]、[[prague]] 和 [[fusaka]] 升级中不需要权益证明或 blob 的 EIP。其中包括瞬态存储（EIP-1153）、MCOPY（EIP-5656）、EIP-6780 中对 SELFDESTRUCT 的改动、BLS12-381 和 secp256r1 预编译合约（EIP-2537、EIP-7951）、设置代码交易（EIP-7702）、状态中的历史区块哈希（EIP-2935）、CLZ 操作码（EIP-7939）和 eth_config RPC 方法（EIP-7910）。EIP-4844 等 blob EIP 被推迟，信标链 EIP 被略去，EIP-1559 和 EIP-3198 则留给费用市场方面的 ECIP。

ETC 博客上 2026-03-30 的费用市场文章称它“基本上没有争议”，可以独立于国库之争推进。启用区块待定，它是一份草案。[[ecip-1130]] 涵盖相似内容，但范围更窄。
