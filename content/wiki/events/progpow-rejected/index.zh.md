---
title: ETC 否决 ProgPoW
summary: 2019-11-21 的核心开发者会议就否决 ECIP-1070 ProgPoW 达成粗略共识，而 Keccak-256 提案 ECIP-1049 则未有结论。
caption: 核心开发者否决 ProgPoW，Keccak 问题仍悬而未决。
translation: machine
---

这次会议于 2019-11-21 13:00 UTC 在 ETC Discord 上举行，权衡三个选项，即 [[ecip-1049]]（SHA-3）、[[ecip-1070]]（ProgPoW）和保留 Ethash。会议记录中，[[yaz-khoury]] 说“我们应该向 ETH 发出明确信号，否决它”。Greg 说“上游客户端已经有它了，所以我们至少应该考虑一下”，Alex 说 ProgPoW“必须不断调整，是个巨大的安全漏洞”，[[wei-tang|Wei]] 则要求“建立一个开放流程，以便将来可以允许它”。结果是“以粗略共识否决它，但如果有人力推，可以重新放回草案状态”。关于 Keccak-256，记录写着“尚无结论”（[issue 174](https://github.com/ethereumclassic/ECIPs/issues/174)）。

Khoury 将 ECIP-1070 标记为 Rejected 的拉取请求于当天 17:13 UTC 合并（[PR 193](https://github.com/ethereumclassic/ECIPs/pull/193)）。AMBCrypto 引述了一篇较早的博文，其中 [[bob-summerwill]] 提出了“未来潜在的诉讼”风险，因为 IfDefElse 背后的匿名开发者不愿签署贡献者许可协议。[[etc-labs]] 首席执行官 Terry Culver 通过电子邮件告诉 AMBCrypto，“ETC 没有考虑更换挖矿算法”（[AMBCrypto](https://eng.ambcrypto.com/ethereum-classic-rejects-progpow-while-sha-3-gains-majority-support/)）。
