---
title: Aztlán EVM and Protocol Upgrades (Yingchun Edition)
summary: A rejected Meta ECIP to bring Istanbul changes to ETC as Aztlán, replaced in 2020 by the Phoenix upgrade in ECIP-1088.
aliases: [ECIP-1061]
status: draft
number: 1061
ecipStatus: Rejected
ecipType: Meta
created: 2019-06-06
url: https://ecips.ethereumclassic.org/ECIPs/ecip-1061
sources:
  - {url: https://ecips.ethereumclassic.org/ECIPs/ecip-1061, title: ECIP-1061 Aztlán EVM and Protocol Upgrades (Yingchun Edition)}
  - {url: https://github.com/ethereumclassic/ECIPs/issues/81, title: ECIP-1061 discussion}
  - {url: https://ecips.ethereumclassic.org/ECIPs/ecip-1078, title: ECIP-1078 Phoenix EVM and Protocol Upgrades (Aztlán fix)}
  - {url: https://github.com/ethereumclassic/ECIPs/pull/297, title: Reject Aztlán and pull Phoenix}
  - {url: https://ecips.ethereumclassic.org/ECIPs/ecip-1088, title: ECIP-1088 Phoenix EVM and Protocol Upgrades}
seeAlso: [ecip-1072, ecip-1078, ecip-1088, phoenix, istanbul]
---

## What It Specified

ECIP-1061 was written by [[talha-cross]] and [[wei-tang]] and created on 2019-06-06. It enabled five Istanbul changes, the Blake2 `F` precompile (EIP-152), cheaper `alt_bn128` precompiles (EIP-1108), the `CHAINID` opcode (EIP-1344), cheaper calldata (EIP-2028) and net-metered `SSTORE` gas (EIP-2200). The Yingchun Edition left out the gas repricing of EIP-1884, which [[ecip-1072]] had proposed.

## What Happened

The spec set blocks 778,507 on [[mordor]], 2,058,191 on [[kotti]] and 10,500,839 on mainnet. Mordor activated it on 2020-01-30. Wei Tang's implementation then showed two flaws in the written spec, and [[ecip-1078]] proposed a fix at the same block. In February 2020 both were set aside ([PR 297](https://github.com/ethereumclassic/ECIPs/pull/297)) in favour of [[ecip-1088]], which activated on mainnet as the [[phoenix]] hard fork at block 10,500,839.
