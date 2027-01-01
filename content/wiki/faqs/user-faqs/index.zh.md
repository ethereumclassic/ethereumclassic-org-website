---
title: "用户常见问题"
summary: "为在日常使用 Ethereum Classic 时需要帮助的人准备的常见问题。"
translation: machine
---

> 在这里找不到你要的答案？可以到 ETC 社区的 [Discord](/channels/) 服务器提问。

如果你想收发 ETC、使用部署在 Ethereum Classic 上的应用，或者担心如何安全地使用它，这个页面就是为你准备的。

## Ethereum Classic (ETC) 能像 Ethereum (ETH) 一样使用吗？ {#can-i-use-etc-like-eth}

能。对终端用户来说，Ethereum Classic 的使用方式和 Ethereum 几乎完全一样。你只需确认所用的钱包、应用、交易所或其他服务支持 Classic。

Ethereum Classic 在技术上与 Ethereum 非常相似，两条链共享大量用户指南、教程和操作演示，因此非常推荐阅读 [Ethereum.org 上的社区指南](https://ethereum.org/en/learn/)。

你也可以在 Ethereum Classic 上使用 MetaMask。

## 如何在 MetaMask 中使用 ETC？ {#how-do-i-use-etc-with-metamask}

你可以通过 [ChainList.org](https://chainlist.org/chain/61) 网站把 Ethereum Classic 添加到 MetaMask。如果想手动配置 MetaMask 使用自定义的 Ethereum Classic RPC 节点，请参阅 [MetaMask](/using-metamask-with-etc/) 指南。

## 用硬件钱包连接 MetaMask 时，为什么看不到我的 ETC？ {#hardware-wallet-etc-missing-in-metamask}

这是 MetaMask 的一个[已知问题](https://github.com/MetaMask/metamask-extension/issues/16272)，自 2022-10-25 起一直未关闭：MetaMask 无法识别通过 Ledger Live（以及其他一些硬件钱包）创建的 ETC。解决办法是把 ETC 从 Ledger Live 转到你用同一设备在 MetaMask 中设置的钱包。

## 我不小心把 ETC 转到了自己的 ETH 地址，怎样才能找回？ {#recover-etc-sent-to-an-eth-address}

第一步：别慌。只要你转入的是自己控制或生成的账户，资金大概率可以找回。

找回方法因你使用的软件或交易所而异，这里无法一一列出。可以在网上搜索“[服务名称] recover lost ETC”。你可能需要联系所用服务的客服人员。

例如 [Ledger Wallet](https://support.ledger.com/hc/en-us/articles/360019363320-Eth-recovery-)

## 为什么我的 MetaMask 交易失败了？ {#why-is-my-metamask-transaction-failing}

为了防止同一笔交易被重复创建，每笔 Ethereum Classic 交易都包含一个称为 nonce 的数字，你每发送一笔交易，它就会加一。

有时，尤其是当你以较低的 gas 费发送交易时，交易可能会卡在内存池（mempool）中。这时 MetaMask 可能会为后续交易设置错误的 nonce。

你可以强制 MetaMask 使用正确的 nonce：在 [Blockscout](https://etc.blockscout.com/) 上查看你最后一笔成功交易的 nonce，将其加 1，然后 [在 MetaMask 中手动设置 nonce](https://support.metamask.io/configure/transactions/how-to-customize-a-transaction-nonce/)。自定义 nonce 字段默认是关闭的，MetaMask 的帮助页面介绍了如何开启。

## 如何查看我的 Ethereum Classic 交易？ {#how-to-view-my-transactions}

最常用、功能最全的 Ethereum Classic 浏览器是 [Blockscout](https://etc.blockscout.com/)，[区块浏览器](/explorers/)栏目中还列出了其他几个可选的浏览器。

::see-also{ids="blockscout"}

## 如何获得 ETC？ {#how-can-i-get-etc}

几乎所有主流加密货币[交易所](/exchanges/)都上线了 Ethereum Classic，你可以用法币购买 ETC，也可以用其他加密货币兑换。

如果你有一块比较新的显卡，也可以自己[挖矿](/mining/)获得。

## 使用 Ethereum Classic 推荐哪款钱包？ {#which-wallet-to-use}

根据不同的使用场景，有多种类型的钱包可供选择。更多信息请查看 [钱包](/wallets/) 部分。

## Ethereum Classic 网络上运行着哪些应用？ {#what-apps-run-on-etc}

从中心化交易所、DEX、DeFi、NFT 到跨链桥等等，应有尽有。更多信息请查看[服务](/services/)版块。

## Ethereum Classic 有 DeFi 吗？ {#does-ethereum-classic-have-defi}

有。Ethereum Classic 上有一个规模不大但不断成长的去中心化金融生态，最新动态请查看[金融](/apps/)应用分类。

## 我可以质押 ETC 吗？ {#can-i-stake-my-etc}

不能，至少不能像在权益证明区块链上那样质押。ETC 是工作量证明区块链，要为网络提供安全保障，只能挖矿，不能质押。

有些[借贷协议](/apps/)可能允许你把 ETC 借出以赚取收益，但它们并不属于 Ethereum Classic 协议本身，而且存在交易对手风险。

## 听说 Ethereum Classic 遭受过 51% 攻击，现在还安全吗？ {#is-etc-safe-after-51-attacks}

2020 年，Ethereum Classic 的算力处于历史低位，因而遭遇了一系列 51% 攻击。一般认为，攻击者租用了算力，以双花攻击针对交易所，交易所总共损失了约 1000 万美元的 ETC。

此后，Ethereum Classic 客户端和整个生态采取了多项应对措施，例如交易所延长确认时间、ECIP-1099 以及 MESS。这些措施实施以来，再没有发生过 51% 攻击。

此外，自 2022 年 Ethereum 转向权益证明以来，ETC 成为最大的可用 GPU 挖矿的链，算力比上一次 51% 攻击时增长了 50 到 100 倍。这使得市场上几乎不可能有足够的算力可供租用来发动新的 51% 攻击，即便有，成本也高得令人却步，而且无法保证成功。

和所有工作量证明区块链一样，51% 攻击的可能性是协议设计中不可避免的一部分。随着时间推移，只要 Ethereum Classic 不再遭受此类攻击，利益相关方就可以越来越有信心地认为 51% 攻击已成为过去。

无论如何，51% 攻击者针对小额持有者在经济上并不划算，他们也无法“偷走”你的 ETC。他们通常是通过双花提现来攻击交易所。从历史上看，交易所都能消化这些规模相对较小的攻击，并已实施了上述应对措施。

MESS 现在默认不再启用。[[ecip-1110]] 在 [[spiral]] 升级时于 Core-Geth 中将其关闭，时间是区块 19,250,000，即 2024-02-05。

::see-also{ids="attack-2020-08-a attack-2020-08-b attack-2020-08-c ecip-1100 ecip-1110 how-many-confirmations"}

## 为什么 ETC 充值要等这么久？ {#how-many-confirmations}

2020 年遭遇 51% 攻击之后，一些交易所为 Ethereum Classic 设置了很长的充值等待时间。2020-08-08，Coinbase 把 ETC 的确认时间提高到大约两周。较长的等待可以保护交易所免受双花攻击，但用户的充值到账也要等得更久。

自那几次攻击以来，ETC 的算力增长了 50 到 100 倍，这使交易所有余地要求更少的确认数。

::see-also{ids="attack-2020-08-a attack-2020-08-b attack-2020-08-c is-etc-safe-after-51-attacks"}

## 什么是区块链？ {#what-is-a-blockchain}

区块链是一种特殊的分布式数据库。它最重要的特性是没有人控制它！不需要所有人都去信任某个管理者，所以区块链被称为“无需信任”的。用户以_交易_的形式提交任务，交易被打包成_区块_，区块相互链接形成_链_。

- [区块链是如何运作的：简单讲解](https://youtu.be/SSo_EIwHSd4)
- [7 分钟了解区块链](https://youtu.be/yubzJw0uiE4)
- [区块链技术入门：通俗讲解区块链](https://youtu.be/2yJqjTiwpxM)
- [区块链详解](https://youtu.be/QphJEO9ZX6s)

## 什么是 Ether？ {#what-is-ether}

Ether 是 Ethereum Classic 的原生加密货币，在交易所的交易代码为 ETC。新的 ether 作为奖励发放给矿工，矿工负责验证在 Ethereum Classic 的 EVM 上运行的交易和计算。

Ether 和 ETC 指的都是这种原生加密货币，用于支付部署新智能合约等任务的费用。
[什么是 Ether 和 Ethereum？](https://youtu.be/fjnovGRQrRE)

## 什么是 Gas？ {#what-is-gas}

Gas 是衡量一笔交易所需计算工作量的单位，例如部署智能合约。每笔交易都要用 ETC 支付 gas 费用，以此防止垃圾交易，并分配网络资源。

- [Ethereum Gas 详解](https://youtu.be/hQ78FVSv-vs)
- [Ether 与 Gas 的区别 | 程序员讲解](https://youtu.be/cZ0rYWJzeow)
- [Gas 价格与交易 Nonce](https://mirror.xyz/0x4B0728B9B1E45583bFb8bD738C9C6c8906f2841d/gYK5HwZjAHZuoZXb5FcwcKbGedfX7MbCNt7Dei6oyeM)
