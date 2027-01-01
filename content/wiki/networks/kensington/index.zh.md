---
title: Kensington 测试网
summary: 2019 年 6 月推出的短期 Ethash 工作量证明测试网，用于在各客户端上试验 Atlantis 升级，同年 10 月被 Mordor 取代。
translation: machine
---

Kensington 是一个临时的工作量证明测试网，用于在主网之前试验 [[atlantis]]。其配置文件于 2019-06-04 推送到 [eth-classic/kensington](https://github.com/eth-classic/kensington) 仓库，Atlantis 设定在区块 100（[ECIP-1054](https://ecips.ethereumclassic.org/ECIPs/ecip-1054)）。

[Mordor 发布文章](https://ethereumclassic.org/blog/2019-10-04-mordor-testnet-launch)这样列出它。

> 2019 年创世，Ethash 工作量证明，Görli 测试网计划与 ChainSafe，对 `Atlantis` 的临时测试，Morden - 起始 Nonce = Kensington，支持所有客户端

创世文件给出的链 ID 为 1337，网络 ID 为 88（[Multi-Geth 创世文件](https://github.com/eth-classic/kensington/blob/master/mgeth.json)）。链 ID 1337 也是几种本地开发链的默认值，因此仍保存着 Kensington 的钱包会把两者混淆。Parity Ethereum 2.4.7、Geth Classic 6.0.6 以及 Multi-Geth 1.9.1 或更高版本可以加入该网络。

2019 年 10 月，该仓库更新说明 [[mordor]] 已取代它。
