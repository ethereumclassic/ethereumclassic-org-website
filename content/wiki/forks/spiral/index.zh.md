---
summary: ETC 于 2024 年进行的升级，在区块 19,250,000 引入了 Shanghai 的 EVM 变更，其中包括 PUSH0。MESS 在同一区块关闭。
caption: "引入 Shanghai 的变更，MESS 关闭。"
translation: machine
---

Spiral 将 Ethereum 的 Shanghai 升级功能带到了 Ethereum Classic，以保持与 Ethereum 兼容。

公告：[Spiral Upgrade Retrospective: Success](/blog/2024-02-23-spiral-upgrade-retrospective-success/)。

Spiral 在区块 19,250,000 启用，该区块挖出于 2024-02-05 01:37 UTC，此前自区块 9,957,000 起在 Mordor 上进行了测试。[[ecip-1109]] 包含 EIP-3651（warm COINBASE）、EIP-3855（PUSH0）、EIP-3860（initcode 限制和计量）和 EIP-6049（SELFDESTRUCT 弃用通知）。它未纳入 EIP-4399，因此操作码 0x44 在 ETC 上仍返回区块难度；也未纳入 EIP-4895，因为 ETC 没有验证者。[[ecip-1110]] 将关闭 MESS 的区块设为同一区块，见 [[mess-off]]。
