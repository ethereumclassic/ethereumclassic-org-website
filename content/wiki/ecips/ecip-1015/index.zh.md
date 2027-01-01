---
title: 针对 IO 密集型操作的长期 gas 成本调整，以缓解垃圾交易攻击
summary: 在 2016 年垃圾交易攻击之后，将 EIP-150 对 IO 密集型操作码的 gas 重新定价引入 ETC。于 2016-10-25 在区块 2,500,000 的 Gas Reprice 分叉中启用。
translation: machine
---

2016 年 10 月，Ethereum 和 Ethereum Classic 都遭到垃圾交易攻击，攻击利用定价过低的操作码拖慢节点同步和区块处理。Ethereum 的应对是在区块 2,463,000 的 [[tangerine-whistle]] 中启用 EIP-150。ECIP-1015 由 [[cody-burns]] 撰写，创建于 2016-10-25，它按照 ETC 自己的流程、在另一个区块上为 ETC 采用了同样的 gas 调整。

该分叉于 2016-10-25 在区块 2,500,000 启用。[公告](https://ethereumclassic.org/blog/2016-10-17-gas-reprice-hard-fork)要求节点运营者运行 Classic geth 或 Parity，因为 Ethereum Foundation 的 geth 1.4.18 在 ETH 的分叉区块处没有正确处理 `--oppose-dao-fork` 参数。这是 ETC 在 DAO 分裂之后的首次硬分叉。参见 [[gas-reprice]]。
