---
summary: ETC 于 2022 年进行的升级，引入了两个 London EIP，即减少 gas 退款和 0xEF 代码规则，未纳入 EIP-1559。
caption: "引入 London 的变更，但不含 EIP-1559。"
translation: machine
---

Mystique 将 Ethereum 的 London 升级功能带到了 Ethereum Classic，以保持与 Ethereum 兼容。

公告：[Mystique Hard Fork Successful!](/blog/2022-02-13-mystique-hard-fork-success/)。

Mystique 在区块 14,525,000 启用，该区块挖出于 2022-02-12 18:15 UTC。[[ecip-1104]] 纳入了 EIP-3529（取消 SELFDESTRUCT 的 gas 退款并降低 SSTORE 退款）和 EIP-3541（拒绝以 0xEF 字节开头的新合约代码）。它援引货币政策（[[ecip-1017]]），排除了 EIP-1559 和 EIP-3198，同时排除了 EIP-3554 的炸弹推迟。测试网先行启用，Mordor 在区块 5,520,000，Kotti 在区块 5,578,000，均在 2022 年 1 月。
