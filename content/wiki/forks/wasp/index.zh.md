---
summary: ETC 上计划中的两次 PQAI 分叉里的第一次。它增加 EIP-7702 和固定为零的基础费用。目标是 2027 年 2 月初在 Mordor 启用，2027 年第一季度在主网启用。
aliases: [PQAI 分叉 1]
caption: 账户可以运行代码，基础费用为零。
translation: machine
---

Wasp 是 PQAI 计划两次分叉中的第一次，该计划让 Ethereum Classic 账户为量子计算机能够破解现有签名的那一天做好准备。[[ecip-1132|ECIP-1132]] 规定了它，作者是 [[cody-burns]]、[[diego-ll]] 和 [[istora-mandiri]]。这是一份草案，其 Mordor 和主网区块均为待定。

这次分叉从 Ethereum 的 [[london]]、[[cancun]] 和 [[prague]] 升级中取了五个 EIP：

- EIP-7702 让现有地址运行合约代码。账户日后可以借此迁移到后量子签名，同时保留原地址。
- EIP-1559 带来较新的交易格式。[[ecip-1131|ECIP-1131]] 将基础费用固定为零，因此不会销毁任何费用，矿工获得全部手续费。
- EIP-1153 增加瞬态存储。
- EIP-5656 增加 `MCOPY` 操作码。
- EIP-6780 将 `SELFDESTRUCT` 限制为仅适用于在同一交易中创建的合约。

自 2026-12-20 起，一个公共开发网以 [[core-geth]]、[[geth-classic]]、[[nethermind-etc-plugin]] 和 [[retc]] 运行着 Wasp。在 [[community-call-65]] 上，客户端维护者同意争取在 2027 年 2 月初于 Mordor 启用。主网的目标时间为 2027 年第一季度。分叉之前每个节点都需要更新到新版本，各客户端的进展见[PQAI 页面](/pqai/)。[[stinger]] 是第二次分叉。
