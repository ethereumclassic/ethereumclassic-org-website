---
title: "什么是 WETC？"
translation: machine
---

---
**你可以在这里收听或观看本文的视频：**

::video{provider=youtube id=Q03_NutyP7Q}

---

## 原生加密货币与 ERC-20 代币

![原生币与 ERC-20 代币。](./1.png)

原生加密货币是区块链内部用于向区块生产者支付报酬和支付交易费的币。它们是这些系统协议的基本组成部分。

之所以称为“原生”，是因为它们由协议按区块发行，用于向工作量证明或权益证明区块链中的矿工或验证者支付报酬。

原生加密货币的例子有 Ethereum Classic（ETC）区块链中的 $ETC、Bitcoin（BTC）中的 $BTC，以及 Ethereum（ETH）中的 $ETH。

ERC-20 代币则是通过部署在 ETC 或 Ethereum 等 EVM（以太坊虚拟机）区块链上的智能合约创建的。

它们不是原生的，因为它们不用于区块奖励或交易费，而是由 DApp 开发者自由创建，可以用于许多用途。

ERC-20 代币的例子有 ETC 上的 SHIBA Inu Classic，或 Ethereum 上的 SHIBA Inu。

## DApp 使用 ERC-20 代币标准

![ETCSwap 和 Hebe Swap 使用 ERC-20 代币。](./2.png)

2015 年 Ethereum Classic 和 Ethereum 还是同一条区块链时，原生币被创建并发行出来，用于向矿工支付区块奖励和交易费。Ethereum 从 ETC 分裂出去后，$ETH 和 $ETC 分别成为各自的原生币。

不过，由于 Ethereum Classic 和 Ethereum 都是智能合约区块链，开发者现在可以在 ETC 和 ETH 内部为自己的 DApp 或其他众多用例创建大量 ERC-20 代币。

由于绝大多数开发者都在使用 ERC-20 代币标准，它已成为几乎所有代币事实上的格式。这促使所有 DApp 开发者都为 ERC-20 代币构建支持能力，但要让 DApp 同时兼容原生加密货币，就会增加复杂性。

为了避免这种复杂性，一个巧妙的解决办法是创建一个 ERC-20 智能合约，把 $ETC 转换成 $WETC。

## 放进 ERC-20 智能合约的 ETC 就是 WETC

![创建或赎回 WETC。](./3.png)

Wrapped ETC 即 WETC，在市场上的符号为 $WETC，是一种可以与 ETC 相互转换的 ERC-20 代币。

要创建新的 $WETC，用户需要把 $ETC 发送到一个智能合约，智能合约会把 $WETC 返回到用户的账户。

例如，如果用户向 Wrapped ETC 智能合约发送 100 $ETC，合约就会向该用户的账户返回 100 $WETC。

用户想把 $WETC 换回 $ETC 时，可以把 $WETC 发送到该智能合约，合约会把 $ETC 返回到他们的账户。

例如，如果用户向 Wrapped ETC 智能合约发送 100 $WETC，合约就会向该用户的账户返回 100 $ETC。

## WETC 适用于所有支持 ERC-20 标准的 DApp

![WETC 与 DApp。](./4.png)

由于 ETC 网络上的大多数 DApp 都支持 ERC-20 代币标准，WETC 已成为使用这些 DApp 并与之交互的便捷方式。

在兑换类去中心化交易所中尤其如此，用户可以在那里用 $WETC 交易许多其他种类的 ERC-20 代币。

未来，股票、债券、共同基金、ETF、衍生品和期货合约等许多外部资产，都将以 ERC-20 代币的形式在区块链内部呈现，并在去中心化兑换交易所中交易。

## WETC 可以存在于多条区块链上

![多条区块链上的 WETC。](./5.png)

既然 ERC-20 代币可以代表区块链之外的资产，那么其他区块链上的币同样可以表示为 ERC-20 代币。

例如，WETC 可以存在于 Ethereum Classic 中供 DApp 使用，也可以存在于 Ethereum、Binance Smart Chain 以及许多其他智能合约区块链中。

这促进了所谓的区块链互操作性。

目前，处理不同区块链网络之间连接的技术，也就是所谓的“跨链桥”，还不如它们所连接的区块链环境安全。因此，在可能的情况下，把封装代币送回其原生链会更安全。

存在于多条链上的封装代币有 WETC、WETH、WBTC、WBNB 等许多种。

## Ethereum Classic 上的 WETC 版本

目前 Ethereum Classic 区块链上部署了多个版本的 WETC。我们不对这些项目进行审核或背书，仅为方便起见在此列出。

1. [The Canonical Wrapped Ether (WETC) Initiative](https://wrappedether.org)，由 [Ethereum Classic DAO](https://ethereumclassic.com) 发起。
 * Solidity >=0.4.22 <0.6
 *  已验证合约：[0x1953cab0E5bFa6D4a9BaD6E05fD46C1CC6527a5a](https://blockscout.com/etc/mainnet/address/0x1953cab0E5bFa6D4a9BaD6E05fD46C1CC6527a5a/contracts#address-tabs)
2. [Wrapped ETC (WETC)](https://hebeswap.com/wetc.html)，由 [HebeBlock](https://hebeblock.com/) 推出
 * Solidity ^0.4.18 <0.4.21 
 * 已验证合约：[0x82A618305706B14e7bcf2592D4B9324A366b6dAd](https://blockscout.com/etc/mainnet/address/0x82A618305706B14e7bcf2592D4B9324A366b6dAd/contracts#address-tabs)

---

**感谢阅读本文！**

想进一步了解 ETC，请访问：https://ethereumclassic.org
