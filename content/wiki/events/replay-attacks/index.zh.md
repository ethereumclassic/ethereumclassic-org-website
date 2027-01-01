---
title: 重放攻击波及交易所
summary: 自 2016-07-20 的 DAO 分叉起，为一条链签名的交易在另一条链上被重放，Yunbi 报告损失 40,000 ETC。
aliases: [重放攻击]
caption: 一条链上的提款被复制到另一条链上。
translation: machine
---

2016-07-20 [[dao-fork]]之后，两条链运行相同的客户端，因此在一条链上广播的交易可以被打包进另一条链（[Wikipedia](https://en.wikipedia.org/wiki/Ethereum_Classic)）。2016-07-29，CoinDesk 报道称有交易者利用 [[coinbase]]，按照公开的步骤获取“免费”的 ETC。Yunbi 表示因重放漏洞损失了 40,000 ETC，并将自行承担损失。BTC-e 称，由于用户将资金转往 [[poloniex]]，其 ETC 持仓被掏空，并宣称“在目前情况下，ethereum classic 是一个骗局”。Poloniex 和 [[kraken]] 生成了新地址，避免用户在两条链上同时转账（[CoinDesk](https://www.coindesk.com/markets/2016/07/29/rise-of-replay-attacks-intensifies-ethereum-divide)）。

曾参与 Ethereum 的 Go 客户端开发的 Zsolt Felföldi 告诉 CoinDesk：“将这两个网络分开从来就不在真正的计划之中。”[[arvicco]] 表示，分叉的一方“有责任实现干净的分离”，不应“把负担推给仍处于共识中的一方”（[CoinDesk](https://www.coindesk.com/markets/2016/07/29/rise-of-replay-attacks-intensifies-ethereum-divide)）。[[bittrex]] 首席执行官 Bill Shihara 说“一些交易所因重放攻击损失了用户的代币”（[CoinIdol](https://coinidol.com/ethereum-classic-war-at-the-cryptocurrency-exchanges/)）。Bitcoinist 于 2016-08-11 报道了一场 Reddit AMA，其中 Coinbase 安全团队的 Rob-coinbase 写道，“我们被重放攻击了价值约 $40k USD 的 ETC”，此后已为客户全额追回（[Bitcoinist](https://bitcoinist.com/brian-armstrong-coinbase-ethereum/)）。

ETC 于 2017-01-13 通过 [[die-hard]] 升级进行了更新，解决了交易重放问题（[Wikipedia](https://en.wikipedia.org/wiki/Ethereum_Classic)）。
