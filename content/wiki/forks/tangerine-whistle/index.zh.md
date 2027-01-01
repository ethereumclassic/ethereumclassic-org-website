---
summary: Ethereum 于 2016 年 10 月针对垃圾交易攻击进行的 gas 重新定价（EIP-150）。一周后，ETC 在 Gas Reprice 分叉中以 ECIP-1015 采纳了它。
caption: "2016 年垃圾交易攻击之后，重新定价 IO 操作码。"
translation: machine
---

Tangerine Whistle 于 2016-10-18 在 Ethereum 的区块 2,463,000 启用。当年秋季发生拒绝服务攻击后，EIP-150 提高了 SLOAD、BALANCE、EXTCODESIZE 和 CALL 等 IO 密集型操作码的 gas 成本。

ETC 以 [[ecip-1015]] 采纳了同样的变更。该 ECIP 权衡了在区块 2,463,000 提早切换与在区块 2,500,000 进行硬分叉两种方案，网络最终于 2016-10-25 在区块 2,500,000 以 [[gas-reprice]] 启用。
