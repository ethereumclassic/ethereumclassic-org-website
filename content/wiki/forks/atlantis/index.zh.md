---
summary: ETC 于 2019-09-12 在区块 8,772,000 进行的升级，加入了 Spurious Dragon 和 Byzantium 的变更，其中包括 REVERT、STATICCALL 和收据状态码。
caption: "引入 Byzantium 的 EVM 变更。"
translation: machine
---

Atlantis 将 Ethereum 上尚未引入的 Spurious Dragon 和 Byzantium 变更带到了 Ethereum Classic。它按照 meowsbits 撰写的 [[ecip-1054]]，于 2019-09-12 在区块 8,772,000 启用。

它启用了十个 EIP。来自 Spurious Dragon 的是状态树清理（EIP-161）和合约代码大小限制（EIP-170）。来自 Byzantium 的是 `REVERT`、`RETURNDATASIZE`、`RETURNDATACOPY` 和 `STATICCALL` 操作码、`alt_bn128` 和模幂运算预编译合约、收据中的交易状态码（EIP-658），以及将叔块计算在内的难度调整（EIP-100）。

Constantinople 的功能被有意排除在外，以便单独测试这些变更。它们随后在 [[agharta]] 中引入。在主网启用之前，Atlantis 于 2019 年 6 月和 7 月先后在 [[kensington|Kensington]]（区块 100）、[[kotti]]（区块 716,617）和 [[morden|Morden Classic]]（区块 4,729,274）上运行。

公告：[Atlantis Hard Fork Upgrade](/blog/2019-09-12-atlantis-hard-fork-upgrade/)。
