---
title: Gas Reprice
summary: ETC's first own hard fork, at block 2,500,000 on 2016-10-25. It adopted the EIP-150 gas repricing to stop the 2016 spam attacks on IO-heavy opcodes.
status: draft
chain: etc
block: 2500000
date: 2016-10-25
ecips: [ecip-1015]
symbol: tabler/gas-station
caption: IO opcodes cost more after the 2016 spam.
adopts: [tangerine-whistle]
sources:
  - https://ecips.ethereumclassic.org/ECIPs/ecip-1015
  - {url: https://eips.ethereum.org/EIPS/eip-150, title: "EIP-150: Gas cost changes for IO-heavy operations"}
  - {url: https://etc.blockscout.com/block/2500000, title: "ETC block 2,500,000, mined 2016-10-25 04:06 UTC", date: 2016-10-25}
seeAlso: [die-hard]
---

In October 2016 both Ethereum and Ethereum Classic were hit by transaction spam that used opcodes priced far below their cost to nodes. Sync slowed and valid transactions waited a long time for a block. Ethereum fixed this in Tangerine Whistle at block 2,463,000. Ethereum Classic adopted the same EIP-150 gas changes as [[ecip-1015]], written by Cody W Burns, and activated them at its own block 2,500,000 on 2016-10-25.

EIP-150 raised the gas cost of `EXTCODESIZE`, `EXTCODECOPY`, `BALANCE`, `SLOAD`, `CALL` and `SELFDESTRUCT`, and limited the gas a call can pass on to 63/64 of what is left. The ECIP also covered the coordination work, getting Classic Geth and Parity releases out to pools, exchanges and wallets.

The fork passed without a network split. It was the first protocol upgrade on Ethereum Classic after the [[dao-fork]].

The announcement: [Gas Reprice Hard Fork on ETC block 2,500,000 (October 25)](/blog/2016-10-17-gas-reprice-hard-fork/).
