---
title: Long-term gas cost changes for IO-heavy operations to mitigate transaction spam attacks
summary: Brought EIP-150 gas repricing for IO-heavy opcodes to ETC after the 2016 spam attacks. Activated at block 2,500,000 on 2016-10-25 in the Gas Reprice fork.
aliases: [ECIP-1015]
status: draft
number: 1015
ecipStatus: Final
ecipType: Standards Track
ecipCategory: Core
created: 2016-10-25
url: https://ecips.ethereumclassic.org/ECIPs/ecip-1015
sources:
  - {url: https://ecips.ethereumclassic.org/ECIPs/ecip-1015, title: ECIP-1015 Long-term gas cost changes for IO-heavy operations}
  - {url: https://eips.ethereum.org/EIPS/eip-150, title: EIP-150}
  - {url: https://ethereumclassic.org/blog/2016-10-17-gas-reprice-hard-fork, title: "Gas Reprice Hard Fork on ETC block 2,500,000", date: 2016-10-17}
seeAlso: [gas-reprice, tangerine-whistle, cody-burns]
---

In October 2016 both Ethereum and Ethereum Classic were hit by transaction spam that used underpriced opcodes to slow node sync and block processing. Ethereum answered with EIP-150 at block 2,463,000 in [[tangerine-whistle]]. ECIP-1015, written by [[cody-burns]] and created on 2016-10-25, adopted the same gas changes for ETC under its own process, on a separate block.

The fork activated at block 2,500,000 on 2016-10-25. The [announcement](https://ethereumclassic.org/blog/2016-10-17-gas-reprice-hard-fork) asked node operators to run Classic geth or Parity, because the Ethereum Foundation's geth 1.4.18 did not handle the `--oppose-dao-fork` flag correctly at the ETH fork block. It was ETC's first hard fork after the DAO split. See [[gas-reprice]].
