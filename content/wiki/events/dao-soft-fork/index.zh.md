---
title: The DAO 软分叉的提出与放弃
summary: 2016-06-24，Geth 1.4.8 和 Parity 1.2.0 让矿工可以投票支持冻结 DAO 资金的软分叉；2016-06-28 一个拒绝服务缺陷曝光后，该投票在区块 1,800,000 未获通过。
caption: 矿工就冻结 DAO 资金投票，随后因 DoS 缺陷放弃。
translation: machine
---

2016-06-24，Péter Szilágyi 发布了代号为“DAO Wars”的 Geth 1.4.8，并表示 Parity 1.2.0 带有类似机制。以 `--dao-soft-fork` 启动 Geth 的矿工会将区块 gas 上限“向 π 百万”下调，其余矿工则保持在 470 万。如果决定性区块 1800000 的 gas 上限为 4M 或更低，已更新的客户端将针对所有 DAO 阻止释放资金的 DAO 交易，只保留少数白名单账户用于返还资金（[Ethereum Foundation](https://blog.ethereum.org/2016/06/24/dao-wars-youre-voice-soft-fork-dilemma)）。Coinfox 引用一位 Reddit 用户的话称：“这东西看起来不可能经过了充分测试”（[Coinfox](https://www.coinfox.info/news/5791-ethereum-launches-voting-on-the-dao-soft-fork-fix)）。

2016-06-28，Tjaden Hess、River Keefer 和 Emin Gün Sirer 展示了一个拒绝服务攻击途径。在该分叉下，触及 DAO 的交易“会执行失败，但不收取任何 gas”（[Hacking, Distributed](https://hackingdistributed.com/2016/06/28/ethereum-soft-fork-dos-vector/)）。同一天，Felix Lange 发布的安全警报让矿工运行 geth 1.4.7，或不带该参数运行 1.4.8（[Ethereum Foundation](https://blog.ethereum.org/2016/06/28/security-alert-dos-vulnerability-in-the-soft-fork)）。区块 1,800,000 于 2016-06-30 16:38 UTC 挖出，gas 上限为 4,712,388，因此该分叉未启用（[Blockscout](https://etc.blockscout.com/block/1800000)）。

ethereumclassic.org 的时间线称矿工“很快决定不使用它”，剩下的选项只有“一次有争议的硬分叉”（[ethereumclassic.org](https://ethereumclassic.org/knowledge/history/)）。那就是后来的 [[dao-fork]]。
