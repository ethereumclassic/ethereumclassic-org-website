---
title: Mordor 测试网
summary: Ethereum Classic 的主要测试网，一条链 ID 为 63 的 Etchash 工作量证明链，2019 年 10 月启动，用以取代 Morden、Kensington 和 Nazgul。
translation: machine
---

Mordor 于 2019-10-04 宣布，是一个公平启动、受所有 ETC 客户端支持的 Ethash 工作量证明测试网，旨在取代 [[morden|Morden]]、[[kensington|Kensington]] 和 [[nazgul|Nazgul]] 测试网（[发布文章](https://ethereumclassic.org/blog/2019-10-04-mordor-testnet-launch)）。其创世区块的时间为 2019-10-03 22:31 UTC（[区块 0](https://etc-mordor.blockscout.com/block/0)）。与主网一样，它现在使用 Etchash 挖矿，ETC 升级在进入 [[mainnet]] 之前先在 Mordor 上启用。

它的代币是 Mordor Ether（METC），由志愿者运营的水龙头发放，或用 Core-Geth 的 `geth --mordor --mine` 在本地挖出（[测试网指南](https://ethereumclassic.org/blog/2023-06-13-using-the-etc-testnet-mordor)）。ETC Cooperative 运营公共端点 `https://rpc.mordor.etccooperative.org`，[[0xrpc]]、[[etc-network-info]]、[[thirdweb]] 和 [[blockscout-api-rpc|Blockscout]] 也提供无需密钥的端点。[[tatum]]、[[swiftnodes]]、[[getblock]] 和 [[routemesh]] 为 Mordor 提供服务，但需要免费密钥或有严格的速率限制。Blockscout 运行着一个[区块浏览器](https://etc-mordor.blockscout.com)。ethereum-lists 中列出的水龙头有 [HebeSwap](https://easy.hebeswap.com/#/faucet) 和 [faucet.mordortest.net](https://faucet.mordortest.net)。配置文件位于 [github.com/mordortestnet](https://github.com/mordortestnet)。

已退役的权威证明网络 [[kotti]] 曾与 Mordor 并行运行，直到 Core-Geth 于 2023 年 7 月将其移除。
