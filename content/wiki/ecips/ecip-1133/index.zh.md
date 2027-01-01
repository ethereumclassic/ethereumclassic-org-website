---
title: 分叉 2（Stinger）frame 交易与协议升级
summary: Stinger 硬分叉的 Meta ECIP 草案，添加 frame 交易及其所需的 EIP，使 ETC 账户可以迁移到后量子签名。
translation: machine
---

[[cody-burns]]、[[diego-ll]] 和 [[istora-mandiri]] 于 2026-12-05 创建了 ECIP-1133。它定义了 [[stinger]] 硬分叉，该分叉按照 Ethereum 在 [[hegota]] 中启用的形式，将 EIP-8141 即 frame 交易引入 ETC。

在 frame 交易中，由账户自身的代码或协议中的验证器批准交易。EIP-8141 定义了两个验证器，即 secp256k1 和后量子的 leanSPHINCS 方案。EIP-7851 让账户可以停用其 ECDSA 密钥，且这一改动不可逆。

另外十个 EIP 是 EIP-2780、EIP-7623、EIP-7708、EIP-7778、EIP-7825、EIP-7928、EIP-7976、EIP-8037、EIP-8038 和 EIP-8246。其中八个来自 Ethereum 的 Amsterdam 升级，属于 [[glamsterdam]] 的一部分。

该分叉以 [[ecip-1132|ECIP-1132]] 和 [[ecip-1131|ECIP-1131]] 为前提。由于所依据的 Ethereum 草案仍在变动，作者预计它在脱离草案状态之前还会修改。Mordor 和主网的启用区块待定。
