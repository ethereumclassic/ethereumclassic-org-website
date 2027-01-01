---
title: Atlantis EVM and Protocol Upgrades
summary: The Meta ECIP for Atlantis, which brought the Spurious Dragon and Byzantium EVM changes to ETC at block 8,772,000 on 2019-09-12.
aliases: [ECIP-1054]
status: stub
number: 1054
ecipStatus: Final
ecipType: Meta
created: 2019-02-11
url: https://ecips.ethereumclassic.org/ECIPs/ecip-1054
sources:
  - {url: https://ecips.ethereumclassic.org/ECIPs/ecip-1054, title: ECIP-1054 Atlantis EVM and Protocol Upgrades}
  - {url: https://github.com/ethereumclassic/ECIPs/issues/67, title: ECIP-1054 discussion}
  - {url: https://ecips.ethereumclassic.org/ECIPs/ecip-1066, title: ECIP-1066 Ethereum Classic Network Description}
seeAlso: [atlantis, spurious-dragon, byzantium]
---

## What It Specified

ECIP-1054 was written by [[meowsbits]] and created on 2019-02-11. It enabled ten Ethereum improvement proposals from the Spurious Dragon and Byzantium upgrades, including state-trie clearing (EIP-161), the contract code size limit (EIP-170), the `REVERT`, `RETURNDATASIZE`, `RETURNDATACOPY` and `STATICCALL` opcodes, the `alt_bn128` and modular exponentiation precompiles, status codes in receipts (EIP-658) and a difficulty adjustment that counts uncles (EIP-100).

The spec set activation at block 100 on [[kensington|Kensington]], 716,617 on [[kotti]], 4,729,274 on [[morden|Morden]] and 8,772,000 on ETC mainnet. ECIP-1066 records the mainnet activation on 2019-09-12 as the [[atlantis]] hard fork. The ECIP is Final.
