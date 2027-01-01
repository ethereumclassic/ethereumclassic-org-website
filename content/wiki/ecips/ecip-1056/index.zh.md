---
title: Agharta EVM 与协议升级
summary: Agharta 的 Meta ECIP，它于 2020 年 1 月在区块 9,573,000 将 Constantinople 和 Petersburg 的操作码（其中包括 CREATE2）引入 ETC。
translation: machine
---

## 规定内容

ECIP-1056 由 [[meowsbits]] 和 [[wei-tang]] 撰写，创建于 2019-03-25。它启用了三项 Ethereum 改进提案，即按位移位指令（EIP-145）、`CREATE2` 操作码（EIP-1014）和 `EXTCODEHASH` 操作码（EIP-1052）。它沿用 Petersburg 的做法，没有纳入 Ethereum 已放弃的 `SSTORE` 净 gas 计量改动。

规范设定的启用区块为 [[morden|Morden]] 上的 5,000,381、[[mordor]]上的 301,243、[[kotti]]上的 1,705,549 和 ETC 主网上的 9,573,000。主网区块于 2020-01-12 挖出，即 [[agharta]] 硬分叉。该 ECIP 状态为 Final。
