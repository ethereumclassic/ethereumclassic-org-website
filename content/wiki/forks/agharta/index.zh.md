---
summary: ETC 于 2020-01-12 在区块 9,573,000 进行的升级，加入了 Constantinople 的 CREATE2、EXTCODEHASH 和按位移位操作码，但不含 EIP-1283 的 SSTORE 变更。
caption: "引入 Constantinople 的变更，包括 CREATE2。"
translation: machine
---

Agharta 将 Ethereum 的 Constantinople 升级中的 EVM 操作码带到了 Ethereum Classic。它按照 meowsbits 和 Wei Tang 撰写的 [[ecip-1056]]，于 2020-01-12 在区块 9,573,000 启用。

它启用了三个 EIP。EIP-145 增加按位移位指令，EIP-1014 增加 `CREATE2` 操作码，EIP-1052 增加 `EXTCODEHASH`。它还纳入了 Ethereum 的 Petersburg 变更，即在发现重入问题后取消 EIP-1283 的 `SSTORE` 净 gas 计量。

测试网先行启用。[[morden|Morden Classic]] 于 2019-11-13 在区块 5,000,381 切换，Mordor 于 2019-11-20 在区块 301,243 切换，Kotti 于 2019-12-11 在区块 1,705,549 切换。

公告：[Agharta Hard Fork Upgrade](/blog/2020-01-11-agharta-hard-fork-upgrade/)。
