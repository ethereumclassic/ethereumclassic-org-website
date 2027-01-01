---
summary: Ethereum 于 2021 年进行的升级，带来 EIP-1559 费用市场。ETC 在 Mystique 中采纳了其中两个 EIP，未纳入 EIP-1559 和 BASEFEE。
caption: "EIP-1559 销毁基础费用。"
translation: machine
---

London 于 2021-08-05 在 Ethereum 的区块 12,965,000 启用，包含 EIP-1559（基础费用市场，基础费用被销毁）、EIP-3198（BASEFEE 操作码）、EIP-3529（减少 gas 退款）、EIP-3541（拒绝以 0xEF 开头的新代码）和 EIP-3554（推迟难度炸弹）。

ETC 于 2022-02-12 在区块 14,525,000 的 [[mystique]] 中采纳了 EIP-3529 和 EIP-3541。[[ecip-1104]] 排除了 EIP-1559，理由是它与货币政策冲突（[[ecip-1017]]）；排除 EIP-3198，因为它依赖 EIP-1559；排除 EIP-3554，因为 ETC 已经移除了难度炸弹。草案 [[ecip-1111]] 为 ETC 提出了 EIP-1559 的一个变体，将基础费用发送到国库，它是 [[olympia]] 的一部分。
