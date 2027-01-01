---
title: "DAO 分叉"
summary: 2016-07-20，Ethereum 在区块 1,920,000 将 The DAO 的 ether 转入退款合约。ETC 是未接受这一状态变更、继续运行的那条链。
caption: "Ethereum 改写状态来退还 The DAO 的资金，ETC 拒绝了。"
translation: machine
---

它并不是这条链上的分叉。2016 年 6 月 [[dao-hack]] 之后，Ethereum 发布了一次硬分叉，于 2016-07-20 在区块 1,920,000 做了一次非常规状态变更。它将 The DAO 及其子 DAO 的余额，约 1200 万 ETH，转入位于 `0xbf4ed7b27f1d666546e30d74d50d173d20bca754` 的 WithdrawDAO 合约，DAO 代币持有者可以在那里按每 100 个 DAO 代币取回 1 ETH。

跟随分叉的客户端切换到了新状态。宣布分叉的 Ethereum Foundation 文章告诉希望留在原链上的用户使用 `--oppose-dao-fork` 参数运行，并提醒两条链之间可能发生交易重放。保留未改动账本的矿工和用户成为了 Ethereum Classic。区块 1,920,000 在 ETC 上是一个普通区块，四天后 ETC 开始在 Poloniex 交易（[[etc-trading]]）。
