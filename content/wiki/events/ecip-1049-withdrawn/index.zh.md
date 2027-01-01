---
title: ECIP-1049 Keccak 提案撤回
summary: 2022-05-20，Bob Summerwill 以缺乏实际推进和明确共识为由，撤回了将 ETC 工作量证明从 Etchash 改为 Keccak-256 的提案 ECIP-1049。
caption: 改用 Keccak-256 的提案撤回，ETC 继续使用 Etchash。
translation: machine
---

[[bob-summerwill]] 于 2022-05-20 发起拉取请求，撤回拟以 Keccak-256 取代 Etchash 的 [[ecip-1049]]。他给出三点理由：“数月来一直没有任何实际工作”，“对该功能的启用没有明确共识”，以及“我们也已经错过了在 Ethereum 的 ‘The Merge’ 事件以及预期中涌入 ETC 的大量算力之前完成过渡的时机”（[PR 486](https://github.com/ethereumclassic/ECIPs/pull/486)）。ECIP 编辑 [[r0n1n]] 于 21:35 UTC 合并了它。两分钟后，r0n1n 关闭了[拉取请求 465](https://github.com/ethereumclassic/ECIPs/pull/465)，那是 r0n1n 于 2022-02-20 发起的、要将该 ECIP 改为 Rejected 状态的请求。

该提案的作者是 [[antsankov]] 和 Summerwill，起草于 2019-01-08（[ECIP-1049](https://ecips.ethereumclassic.org/ECIPs/ecip-1049)）。在第 22 次核心开发者电话会上，Tsankov 卸任提案推动人，由 Summerwill 接手，并有时间将文本更新至符合 ECIP-1000。会议记录指出“有据可查的缺乏共识”是“房间里的大象”（[ethereumclassic.org](https://ethereumclassic.org/blog/2022-02-23-core-devs-call-22-ecip-1049-call-results)）。一个月后，一篇面向 Ethash 矿工的文章称，网络通过那次电话会“公开表明在可预见的未来继续支持 ETChash 挖矿算法”（[ethereumclassic.org](https://ethereumclassic.org/blog/2022-03-18-etc-welcomes-ethash-miners)）。
