---
title: Mystique EVM 与协议升级
summary: Mystique 硬分叉规范，于 2022 年 2 月在区块 14,525,000 将 Ethereum 的 London 改动引入 ETC，但不包含 EIP-1559 的费用销毁。
translation: machine
---

Cody Burns 于 2021-07-28 撰写了 ECIP-1104。它从 London 中采纳了 EIP-3529（取消 SELFDESTRUCT 的 gas 退还并减少 SSTORE 的退还）和 EIP-3541（拒绝代码以 0xEF 字节开头的新合约）。

它没有纳入 EIP-1559 和 BASEFEE 操作码（EIP-3198），因为销毁基础费用与 [[ecip-1017]] 的货币政策相冲突。它也没有纳入推迟难度炸弹的 EIP-3554，因为 ETC 早已移除了难度炸弹。启用区块为 Mordor 上的 5,520,000、Kotti 上的 5,578,000 和主网上的 14,525,000，[[mystique]] 于 2022-02-12 在主网启用。ECIP 列出的实现客户端是 Core-Geth 和 Hyperledger Besu。该 ECIP 状态为 Final。
