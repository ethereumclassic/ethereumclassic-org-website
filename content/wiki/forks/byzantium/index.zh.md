---
summary: Ethereum 于 2017 年进行的升级，增加了 REVERT、STATICCALL 和 zk 预编译合约。ETC 于 2019 年在 Atlantis 中采纳了其 EVM 变更，但不含炸弹推迟和奖励削减。
caption: "REVERT、STATICCALL 和用于 zk-SNARK 的预编译合约。"
translation: machine
---

Byzantium 于 2017-10-16 在 Ethereum 的区块 4,370,000 启用。它增加了 `REVERT`、`RETURNDATASIZE`、`RETURNDATACOPY` 和 `STATICCALL` 操作码、用于 `alt_bn128` 曲线运算和模幂运算的预编译合约、收据中的状态码，以及将叔块计算在内的难度公式。EIP-649 推迟了难度炸弹，并将区块奖励从 5 ETH 降至 3 ETH。

Ethereum Classic 于 2019-09-12 在区块 8,772,000 的 [[atlantis]] 中采纳了 EVM 和收据方面的变更以及 EIP-100（[[ecip-1054]]）。EIP-649 不在其中。ETC 此前已移除炸弹（[[defuse-difficulty-bomb]]），并按照 [[ecip-1017]] 设定奖励。
