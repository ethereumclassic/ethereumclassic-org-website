---
title: Agharta
summary: The 2020-01-12 ETC upgrade at block 9,573,000 that added Constantinople's CREATE2, EXTCODEHASH and bitwise shift opcodes, without the EIP-1283 SSTORE change.
status: draft
chain: etc
block: 9573000
date: 2020-01-12
ecips: [ecip-1056]
symbol: lucide/earth
caption: The Constantinople changes, CREATE2 included.
adopts: [constantinople]
sources:
  - https://ecips.ethereumclassic.org/ECIPs/ecip-1056
  - {url: https://eips.ethereum.org/EIPS/eip-1716, title: "EIP-1716: Petersburg"}
  - {url: https://etc.blockscout.com/block/9573000, title: "ETC block 9,573,000, mined 2020-01-12 06:26 UTC", date: 2020-01-12}
seeAlso: [atlantis, phoenix]
---

Agharta brought the EVM opcodes from Ethereum's Constantinople upgrade to Ethereum Classic. It activated at block 9,573,000 on 2020-01-12, as specified in [[ecip-1056]] by meowsbits and Wei Tang.

It enabled three EIPs. EIP-145 adds bitwise shift instructions, EIP-1014 adds the `CREATE2` opcode and EIP-1052 adds `EXTCODEHASH`. It also folded in Ethereum's Petersburg change, which dropped the EIP-1283 `SSTORE` net gas metering after a reentrancy issue was found.

The testnets went first. [[morden|Morden Classic]] switched at block 5,000,381 on 2019-11-13, Mordor at 301,243 on 2019-11-20 and Kotti at 1,705,549 on 2019-12-11.

The announcement: [Agharta Hard Fork Upgrade](/blog/2020-01-11-agharta-hard-fork-upgrade/).
