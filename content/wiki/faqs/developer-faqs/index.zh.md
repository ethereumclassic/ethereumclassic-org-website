---
title: "开发者常见问题"
summary: "面向想为 Ethereum Classic 做贡献或在其上构建应用的人的常见问题。"
translation: machine
---

> 在这里找不到答案？可以到 ETC 社区的 [Discord](/channels/) 服务器提问，ETC Discord 的 `#dev-general` 频道尤其值得一看。

想学习如何在 Ethereum Classic 上构建应用或协议？这个页面就是为你准备的。

## 我可以在 ETC 上构建哪些应用？ {#what-can-i-build-on-etc}

ETC 使用图灵完备的 EVM，任何智能合约系统都可以部署到 ETC 上，从多签、DeFi 到 NFT，只要你想得到。凡是能部署到 Ethereum 的应用，也都能部署到 Ethereum Classic。

有些链曾经审查过特定的应用和交易。如果你希望自己的应用完全按程序运行，不停机、不受审查、不受第三方干预，不妨考虑部署到 Ethereum Classic！

想看看已部署到 Ethereum Classic 的应用实例，请查看[应用](/apps/)版块。

## 开发应用时，ETH 和 ETC 有什么区别？ {#eth-vs-etc-for-app-developers}

编写合约时没有区别。你可以使用与 Ethereum 相同的开发工具和编程语言（尤其是 Solidity）。

与 Ethereum 的主要区别在于，ETC 的应用生态不同，因此可以直接交互的已部署合约也不同。如果需要接入 Ethereum 上的现有资产，可以使用封装资产、[跨链桥](/apps/)，甚至可以考虑部署这些资产的自有版本。

## 如何为 Ethereum Classic 开发应用？ {#how-to-develop-apps}

请查看[开发指南](/development-guides/)和[开发](/development/)栏目，那里有帮助你部署到 Classic 的教程和工具。

## 如何部署到 Ethereum Classic 区块链？ {#how-to-deploy-to-etc}

首先，准备一些 ETC 用来支付部署合约的 gas，然后确保部署到 Ethereum Classic 网络（Chain ID 61），而不是 Ethereum 网络（Chain ID 1）。

::see-also{ids="mainnet"}

## 有没有可以用来部署到 ETC 的公共 RPC 端点？ {#are-there-public-rpc-endpoints}

有。如果你不想自己运行、同步和维护 Ethereum Classic 节点，可以使用许多免费的公共端点。

请查看 [RPC 端点](/rpc-endpoints/)栏目，以及 [ChainList.org](https://chainlist.org/chain/61)。

## 在 Ethereum Classic 上开发能获得资助吗？ {#can-i-get-funding}

曾有多个计划鼓励在 ETC 上开发。其中之一是 [ETC Grants DAO](/etc-grants-dao/)，BITMAIN 和 ANTPOOL 于 2022 年 7 月承诺为其出资 1000 万美元。ETC Cooperative 于 2024 年底退出，此后由 BITMAIN 运营。在把某个计划纳入安排之前，请先确认它是否接受申请。

Ethereum Classic 没有中心化的金库，因此项目的所有贡献都依靠外部资金。这包括贡献者无偿付出的时间，以及来自第三方的资金激励。

## 如何参与 Ethereum Classic 协议的开发？ {#how-to-help-protocol-development}

你可以通过 [ECIP](/ecips/) 流程提交协议升级提案。如果想帮忙维护客户端代码，可以访问你感兴趣的[客户端](/clients/)的 GitHub 仓库。

::see-also{ids="ecip-1000"}
