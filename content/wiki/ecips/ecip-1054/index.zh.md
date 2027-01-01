---
title: Atlantis EVM 与协议升级
summary: Atlantis 的 Meta ECIP，它于 2019-09-12 在区块 8,772,000 将 Spurious Dragon 和 Byzantium 的 EVM 改动引入 ETC。
translation: machine
---

## 规定内容

ECIP-1054 由 [[meowsbits]] 撰写，创建于 2019-02-11。它启用了 Spurious Dragon 和 Byzantium 升级中的十项 Ethereum 改进提案，包括状态树清理（EIP-161）、合约代码大小限制（EIP-170）、`REVERT`、`RETURNDATASIZE`、`RETURNDATACOPY` 和 `STATICCALL` 操作码、`alt_bn128` 与模幂运算预编译合约、收据中的状态码（EIP-658），以及将叔块计入在内的难度调整（EIP-100）。

规范设定的启用区块为 [[kensington|Kensington]] 上的 100、[[kotti]]上的 716,617、[[morden|Morden]] 上的 4,729,274 和 ETC 主网上的 8,772,000。ECIP-1066 记载，主网于 2019-09-12 启用，即 [[atlantis]] 硬分叉。该 ECIP 状态为 Final。
