---
title: Phoenix EVM 与协议升级
summary: Phoenix 硬分叉，它于 2020 年在区块 10,500,839 将完整的 Istanbul EVM 改动引入 ETC。
translation: machine
---

ECIP-1088 由网名 q9f 的 ECIP 编辑于 2020-02-24 撰写，两天后即召开核心开发者电话会，其议程提议用一次干净的分叉取代对 Aztlán 的修补（[[ecip-1078]]、[[ecip-1086]]）。它启用 EIP-152、EIP-1108、EIP-1344、EIP-1884、EIP-2028 和 EIP-2200，与 Ethereum 的 Istanbul 相同。启用区块为 [[mordor]]上的 999,983、[[kotti]]上的 2,200,013 和主网上的 10,500,839，主网区块与 Aztlán（[[ecip-1061]]）相同。

Core-Geth 和 Hyperledger Besu 实现了它。该 ECIP 还终止了社区对 Geth Classic 客户端和 [[morden|Morden]] 测试网的支持。参见分叉页面 [[phoenix]]。
