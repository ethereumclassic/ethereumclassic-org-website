---
title: Clique 权威证明共识协议
summary: Clique 权威证明共识，2019 年从 Ethereum 的 EIP-225 引入，用于 ETC 的跨客户端测试网 Kotti。
translation: machine
---

2017 年 Ethereum 的工作量证明测试网 Ropsten 遭到垃圾交易攻击之后，Péter Szilágyi 为 go-ethereum 编写了 Clique，即 [EIP-225](https://github.com/ethereum/EIPs/issues/225)。经授权的签名者轮流封装区块，并利用现有的区块头字段投票接纳或剔除其他签名者，因此客户端只需少量代码即可添加该机制。

[[talha-cross]] 于 2019-01-07 提交了 [PR 7](https://github.com/ethereumclassic/ECIPs/pull/7)，将其采纳为 ECIP-1048，“为 Kotti 跨客户端权威证明测试网做准备”。该 PR 于 2019-01-14 合并，提案状态为 Final。[[kotti|Kotti]] 测试网即运行在它之上。
