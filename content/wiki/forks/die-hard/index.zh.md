---
summary: ETC 于 2017-01-13 在区块 3,000,000 进行的升级。它冻结了难度炸弹，重新定价 EXP，并加入了 EIP-155 重放保护，链 ID 为 61。
caption: "暂停难度炸弹，并加入链 ID 61。"
translation: machine
---

Die Hard 于 2017-01-13 在区块 3,000,000 启用，包含三项变更。

第一项是 Igor Artamonov 撰写的 [[ecip-1010]]，它暂停了难度炸弹。从区块 3,000,000 到 5,000,000，炸弹的指数固定为 28，自 5,000,000 起按设定恢复增长，比原计划落后 20 级（2,000,000 个区块）。目的是为日后关于货币政策和共识的决定争取时间。炸弹后来被彻底移除（[[defuse-difficulty-bomb]]）。

第二项是 EIP-155，它将链 ID 写入签名交易，使交易无法在另一条链上重放。Ethereum Classic 使用链 ID 61。第三项是 EIP-160，提高了 `EXP` 操作码的 gas 成本。

公告：[ETC Weekly Newsletter : Die Hard Fork Update Successful!](/blog/2017-01-17-die-hard-fork-upgrade/)。
