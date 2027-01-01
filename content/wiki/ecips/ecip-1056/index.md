---
title: Agharta EVM and Protocol Upgrades
summary: The Meta ECIP for Agharta, which brought the Constantinople and Petersburg opcodes, CREATE2 among them, to ETC at block 9,573,000 in January 2020.
aliases: [ECIP-1056]
status: stub
number: 1056
ecipStatus: Final
ecipType: Meta
created: 2019-03-25
url: https://ecips.ethereumclassic.org/ECIPs/ecip-1056
sources:
  - {url: https://ecips.ethereumclassic.org/ECIPs/ecip-1056, title: ECIP-1056 Agharta EVM and Protocol Upgrades}
  - {url: https://github.com/ethereumclassic/ECIPs/issues/131, title: ECIP-1056 discussion}
  - {url: https://ecips.ethereumclassic.org/ECIPs/ecip-1066, title: ECIP-1066 Ethereum Classic Network Description}
seeAlso: [agharta, constantinople]
---

## What It Specified

ECIP-1056 was written by [[meowsbits]] and [[wei-tang]] and created on 2019-03-25. It enabled three Ethereum improvement proposals, the bitwise shifting instructions (EIP-145), the `CREATE2` opcode (EIP-1014) and the `EXTCODEHASH` opcode (EIP-1052). Following Petersburg, it left out the `SSTORE` net gas metering change that Ethereum had dropped.

The spec set activation at block 5,000,381 on [[morden|Morden]], 301,243 on [[mordor]], 1,705,549 on [[kotti]] and 9,573,000 on ETC mainnet. The mainnet block was mined on 2020-01-12 as the [[agharta]] hard fork. The ECIP is Final.
