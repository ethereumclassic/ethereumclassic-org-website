---
title: 将 ETC 工作量证明算法改为 Keccak256
summary: 提议用不带 DAG 的 Keccak-256 取代 ETC 的 Etchash 工作量证明。自 2019 年起引发讨论，因未达成共识于 2022-05-20 撤回。
translation: machine
---

Alexander Tsankov 在 2019 年 1 月发生 51% 攻击之后，于同月提出了 ECIP-1049。Bob Summerwill 列为共同作者。该提案要用不带 DAG 的 Keccak-256 替换 Ethash（即后来的 Etchash）。文中认为，独立的算法可以建立起专属于 ETC 的挖矿群体，从 Ethereum 租用算力会更加困难，而且合约可以用已有的 `keccak256` 验证区块头。

这一提案引发了多年的争论，其中包括一次 [2022-02-23 的核心开发者电话会](https://ethereumclassic.org/blog/2022-02-23-core-devs-call-22-ecip-1049-call-results)。Bob Summerwill 在 [PR 486](https://github.com/ethereumclassic/ECIPs/pull/486) 中将其撤回，该 PR 于 2022-05-20 合并，理由是没有进行中的工作、没有明确共识，而且已错过 Ethereum 转向权益证明之前的时机。2020 年的 [[ecip-1095]] 是一个采用原版 SHA3-256 的变体，它指明自身被 ECIP-1049 取代。
