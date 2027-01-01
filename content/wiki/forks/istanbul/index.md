---
title: Istanbul
summary: Ethereum's 2019 upgrade with CHAINID, BLAKE2 and cheaper calldata. ETC adopted all six of its EIPs in the Phoenix fork in 2020.
status: stub
chain: eth
block: 9069000
date: 2019-12-08
caption: Cheaper calldata, CHAINID and BLAKE2.
sources:
  - {url: https://eips.ethereum.org/EIPS/eip-1679, title: "EIP-1679: Hardfork Meta Istanbul"}
  - {url: https://ethereum.org/history#istanbul, title: "ethereum.org history, Istanbul"}
  - {url: https://ecips.ethereumclassic.org/ECIPs/ecip-1088, title: "ECIP-1088: Phoenix EVM and Protocol Upgrades"}
seeAlso: [phoenix, ecip-1088]
---

Istanbul activated on Ethereum at block 9,069,000 on 2019-12-08. It carried EIP-152 (a BLAKE2 compression precompile), EIP-1108 (cheaper alt_bn128 precompiles), EIP-1344 (the CHAINID opcode), EIP-1884 (repricing of opcodes whose cost depends on trie size), EIP-2028 (cheaper calldata) and EIP-2200 (net-metered SSTORE gas).

ETC brought in the same six EIPs with [[phoenix]] at block 10,500,839 on 2020-05-31, as specified in [[ecip-1088]].
