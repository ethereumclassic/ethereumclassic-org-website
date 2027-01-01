---
title: Morden Classic Testnet
aliases: [Morden, Morden Classic]
summary: The original Ethereum proof-of-work testnet from 2015, kept running on the Classic side as Morden Classic and dropped from community support with the 2020 Phoenix upgrade.
status: draft
chainId: 62
networkId: 2
testnet: true
lifecycle:
  status: retired
  since: 2020
  note: ECIP-1088 ended community support, and Morden did not receive the Phoenix upgrade.
sources:
  - https://raw.githubusercontent.com/ethereum-lists/chains/master/_data/chains/eip155-62.json
  - {url: https://ethereumclassic.org/blog/2019-10-04-mordor-testnet-launch, title: Mordor Testnet Launch, date: 2019-10-04}
  - {url: https://github.com/eth-classic/morden, title: eth-classic/morden}
  - https://ecips.ethereumclassic.org/ECIPs/ecip-1054
  - https://ecips.ethereumclassic.org/ECIPs/ecip-1056
  - https://ecips.ethereumclassic.org/ECIPs/ecip-1088
---

Morden was the proof-of-work testnet that launched alongside Ethereum in 2015 and mined with Ethash. The [Mordor launch post](https://ethereumclassic.org/blog/2019-10-04-mordor-testnet-launch) records its history in short.

> 2015 Genesis with Ethereum, Ethash Proof-of-Work, 2016 issues with Starting Nonce `2**20`, 2017 Ethereum Foundation abandoned it, 2017 Morden Classic

After the Ethereum Foundation left it, Ethereum Classic clients kept it going as Morden Classic, with chain ID 62, network ID 2 and a coin called Morden Ether (TETC) ([ethereum-lists](https://github.com/ethereum-lists/chains/blob/master/_data/chains/eip155-62.json)). Geth Classic ran it with `geth --testnet` and Parity Ethereum with `parity --chain morden`. Multi-Geth never supported it ([eth-classic/morden](https://github.com/eth-classic/morden)).

ETC upgrades ran on Morden before mainnet. [[atlantis]] activated at block 4,729,274 in July 2019 ([ECIP-1054](https://ecips.ethereumclassic.org/ECIPs/ecip-1054)) and [[agharta]] at block 5,000,381 on 2019-11-13 ([ECIP-1056](https://ecips.ethereumclassic.org/ECIPs/ecip-1056)).

The 2019-10-04 launch of [[mordor]] was meant to replace it. [[ecip-1088]], the [[phoenix]] upgrade, then ended support.

> Both, the Geth Classic client and the Morden testnet will no longer be supported by the community and not recieve the _Phoenix_ ugrades.

In October 2021 two bootnodes were published for anyone who wants to archive the chain. The README names OpenEthereum v3.2.6, Parity Ethereum v2.7.2 and Classic Geth v6.1.12 as clients that still know its last configuration, and notes that the non-zero starting nonce keeps Geth, Multi-Geth and Core-Geth from syncing it ([eth-classic/morden](https://github.com/eth-classic/morden)).
