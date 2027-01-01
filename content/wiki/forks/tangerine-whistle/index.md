---
title: Tangerine Whistle
summary: Ethereum's October 2016 gas repricing (EIP-150) against spam attacks. ETC adopted it as ECIP-1015 in the Gas Reprice fork a week later.
status: stub
chain: eth
block: 2463000
date: 2016-10-18
caption: Reprices IO opcodes after the 2016 spam attacks.
sources:
  - https://eips.ethereum.org/EIPS/eip-608
  - {url: https://ethereum.org/history#tangerine-whistle, title: "ethereum.org history, Tangerine Whistle"}
  - {url: https://eips.ethereum.org/EIPS/eip-150, title: "EIP-150: Gas cost changes for IO-heavy operations"}
  - {url: https://ecips.ethereumclassic.org/ECIPs/ecip-1015, title: "ECIP-1015: Long-term gas cost changes for IO-heavy operations"}
seeAlso: [gas-reprice, ecip-1015]
---

Tangerine Whistle activated on Ethereum at block 2,463,000 on 2016-10-18. EIP-150 raised the gas cost of IO-heavy opcodes such as SLOAD, BALANCE, EXTCODESIZE and CALL, after denial-of-service attacks that autumn.

ETC took the same change as [[ecip-1015]]. The ECIP weighs an early switch at block 2,463,000 against a hard fork at block 2,500,000, and the network activated it at block 2,500,000 on 2016-10-25 as [[gas-reprice]].
