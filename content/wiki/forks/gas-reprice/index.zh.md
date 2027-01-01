---
summary: ETC 的首次自主硬分叉，于 2016-10-25 在区块 2,500,000 进行。它采纳了 EIP-150 的 gas 重新定价，以阻止 2016 年针对 IO 密集型操作码的垃圾交易攻击。
caption: "2016 年垃圾交易攻击之后，IO 操作码涨价。"
translation: machine
---

2016 年 10 月，Ethereum 和 Ethereum Classic 都遭到垃圾交易攻击，这些交易使用定价远低于节点实际开销的操作码。同步变慢，有效交易要等很久才能打包进区块。Ethereum 在区块 2,463,000 的 Tangerine Whistle 中修复了这一问题。Ethereum Classic 以 Cody W Burns 撰写的 [[ecip-1015]] 采纳了同样的 EIP-150 gas 变更，并于 2016-10-25 在自己的区块 2,500,000 启用。

EIP-150 提高了 `EXTCODESIZE`、`EXTCODECOPY`、`BALANCE`、`SLOAD`、`CALL` 和 `SELFDESTRUCT` 的 gas 成本，并将一次调用可传递的 gas 限制为剩余量的 63/64。该 ECIP 还涵盖协调工作，即把 Classic Geth 和 Parity 的新版本送到矿池、交易所和钱包手中。

这次分叉顺利通过，网络没有分裂。它是 [[dao-fork]] 之后 Ethereum Classic 的首次协议升级。

公告：[Gas Reprice Hard Fork on ETC block 2,500,000 (October 25)](/blog/2016-10-17-gas-reprice-hard-fork/)。
