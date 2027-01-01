---
summary: Ethereum 于 2025-12-03 进行的升级，增加了 PeerDAS、交易 gas 上限和 CLZ 操作码。草案 ECIP-1121 为 ETC 列出了其执行层 EIP，不含 blob。
caption: "节点对 blob 数据抽样检查，而不再全部下载。"
translation: machine
---

Fusaka（共识层称 Fulu，执行层称 Osaka）于 2025-12-03 21:49 UTC 在 Ethereum 的区块 23,935,694 启用。EIP-7607 列出了它的变更。主要变更是 PeerDAS（EIP-7594），节点对 blob 数据抽样，而不是全部下载。其他变更包括 2^24 的单笔交易 gas 上限（EIP-7825）、`MODEXP` 的输入限制和更高的 gas 成本（EIP-7823、EIP-7883）、10 MiB 的区块大小上限（EIP-7934）、`CLZ` 操作码（EIP-7939）和一个 secp256r1 预编译合约（EIP-7951）。

Ethereum Classic 尚未启用 Fusaka。[[ecip-1121]] 是为拟议的 [[olympia]] 升级撰写的草案，为 ETC 客户端列出了 EIP-7825、EIP-7883、EIP-7910、EIP-7934、EIP-7935、EIP-7939 和 EIP-7951。它暂缓引入 blob 相关 EIP，将与信标链相关的 EIP-7917 排除在外，并排除 eth/69（EIP-7642），因为后者去掉了总难度。它没有设定启用区块。
