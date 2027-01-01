---
summary: ETC 上计划中的两次 PQAI 分叉里的第二次。它增加 frame 交易，使账户可以使用后量子签名。目标时间为 2027 年第二季度。
aliases: [PQAI 分叉 2]
caption: 账户可以迁移到后量子签名。
translation: machine
---

Stinger 是 PQAI 计划中的第二次分叉，接在 [[wasp]] 之后。[[ecip-1133|ECIP-1133]] 规定了它，作者是 [[cody-burns]]、[[diego-ll]] 和 [[istora-mandiri]]。这是一份草案，作者预计还会修改，其 Mordor 和主网区块均为待定。

它的主要部分是 EIP-8141，即 frame 交易，Ethereum 计划在其 [[hegota]] 升级中引入。frame 交易由账户自身的代码或协议中的验证器批准，两个验证器之一是后量子签名方案 leanSPHINCS。EIP-7851 让账户可以永久停用旧的 ECDSA 密钥。是否迁移由每个账户自行决定，现有账户可以保留原地址。

其他十个 EIP 是 frame 交易所依赖的，大多来自 Ethereum 的 Amsterdam 升级（见 [[glamsterdam]]）。创建状态的 gas 成本仍未确定，因为 Ethereum 的数值不适合 ETC 约 800 万的区块 gas 上限。

Stinger 的目标时间是 2027 年第二季度，且不能早于 Wasp 启用。ECIP-1133 还规定，在 Ethereum 确定将启用的 EIP-8141 版本之前，不在 Mordor 上启用。
