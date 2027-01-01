---
title: Morden Classic 测试网
summary: 2015 年最初的 Ethereum 工作量证明测试网，在 Classic 一侧以 Morden Classic 之名继续运行，随 2020 年的 Phoenix 升级失去社区支持。
translation: machine
---

Morden 是 2015 年与 Ethereum 一同启动的工作量证明测试网，使用 Ethash 挖矿。[Mordor 发布文章](https://ethereumclassic.org/blog/2019-10-04-mordor-testnet-launch)简要记录了它的历史。

> 2015 年与 Ethereum 一同创世，Ethash 工作量证明，2016 年出现起始 Nonce `2**20` 问题，2017 年 Ethereum Foundation 放弃了它，2017 年 Morden Classic

Ethereum Foundation 放弃它之后，Ethereum Classic 客户端让它以 Morden Classic 之名继续运行，链 ID 为 62，网络 ID 为 2，代币称为 Morden Ether（TETC）（[ethereum-lists](https://github.com/ethereum-lists/chains/blob/master/_data/chains/eip155-62.json)）。Geth Classic 用 `geth --testnet` 运行它，Parity Ethereum 用 `parity --chain morden`。Multi-Geth 从未支持过它（[eth-classic/morden](https://github.com/eth-classic/morden)）。

ETC 的升级在进入主网之前先在 Morden 上运行。[[atlantis]] 于 2019 年 7 月在区块 4,729,274 启用（[ECIP-1054](https://ecips.ethereumclassic.org/ECIPs/ecip-1054)），[[agharta]] 于 2019-11-13 在区块 5,000,381 启用（[ECIP-1056](https://ecips.ethereumclassic.org/ECIPs/ecip-1056)）。

2019-10-04 启动的 [[mordor]] 旨在取代它。随后 [[ecip-1088]]，即 [[phoenix]] 升级，终止了对它的支持。

> Geth Classic 客户端和 Morden 测试网都将不再获得社区支持，也不会收到 _Phoenix_ 升级。

2021 年 10 月，有人公布了两个引导节点，供想要归档该链的人使用。README 指出 OpenEthereum v3.2.6、Parity Ethereum v2.7.2 和 Classic Geth v6.1.12 是仍能识别其最后配置的客户端，并说明非零的起始 nonce 使 Geth、Multi-Geth 和 Core-Geth 无法同步它（[eth-classic/morden](https://github.com/eth-classic/morden)）。
