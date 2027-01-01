---
title: Constantinople
summary: Ethereum's 2019 upgrade adding CREATE2, EXTCODEHASH and bitwise shifts. ETC adopted those three opcodes in Agharta on 2020-01-12.
status: stub
chain: eth
block: 7280000
date: 2019-02-28
caption: CREATE2 and cheaper bit shifts.
sources:
  - https://eips.ethereum.org/EIPS/eip-1013
  - {url: https://eips.ethereum.org/EIPS/eip-1716, title: "EIP-1716: Petersburg"}
  - {url: https://ethereum.org/history#constantinople, title: "ethereum.org history, Constantinople"}
  - {url: https://ecips.ethereumclassic.org/ECIPs/ecip-1056, title: "ECIP-1056: Agharta"}
seeAlso: [agharta]
---

Constantinople activated on Ethereum at block 7,280,000 on 2019-02-28, together with Petersburg. It added bitwise shift instructions (EIP-145), `CREATE2` (EIP-1014) and `EXTCODEHASH` (EIP-1052). EIP-1234 delayed the difficulty bomb and cut the block reward from 3 to 2 ETH. Petersburg removed EIP-1283 `SSTORE` net gas metering, which had been planned for Constantinople, after a possible reentrancy issue was found.

Ethereum Classic adopted EIP-145, EIP-1014 and EIP-1052 in [[agharta]] at block 9,573,000 ([[ecip-1056]]), with the Petersburg removal included. EIP-1234 was not adopted.
