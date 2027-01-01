---
title: Astor Testnet
summary: An experimental testnet for Keccak-256 proof of work, the mining change proposed in ECIP-1049, with chain ID 212 in Hyperledger Besu from 2021 until Besu dropped it in 2023.
status: draft
chainId: 212
testnet: true
lifecycle:
  status: retired
  since: 2023-01
  note: Hyperledger Besu removed its Astor configuration in 23.1.0.
sources:
  - {url: https://ethereumclassic.org/blog/2019-10-04-mordor-testnet-launch, title: Mordor Testnet Launch, date: 2019-10-04}
  - {url: https://github.com/besu-eth/besu/pull/2017, title: Add Astor testnet, date: 2021-03-14}
  - {url: https://github.com/etclabscore/core-geth/pull/369, title: Add keccak mining}
  - {url: https://ethereumclassic.org/blog/2022-02-23-core-devs-call-22-ecip-1049-call-results, title: "Core Devs Call 22: ECIP-1049 Call Results", date: 2022-02-23}
  - {url: https://github.com/besu-eth/besu/pull/4869, title: Remove Deprecated Networks, date: 2023-01-02}
  - https://raw.githubusercontent.com/ethereum-lists/chains/master/_data/chains/eip155-212.json
---

Astor was a testnet for mining with Keccak-256 (SHA3) in place of Ethash, the change [[ecip-1049]] proposes. The [Mordor launch post](https://ethereumclassic.org/blog/2019-10-04-mordor-testnet-launch) lists it among the ETC testnets of 2019.

> 2019 Genesis, SHA3 Proof-of-Work, No client support, Experimental testnet

Hyperledger Besu added an Astor configuration on 2021-03-14 with chain ID 212 and ECIP-1049 active from the genesis block ([Besu PR 2017](https://github.com/besu-eth/besu/pull/2017)). A Core-Geth pull request for Keccak mining carried an Astor configuration with network ID and chain ID 212, and was closed without being merged ([Core-Geth PR 369](https://github.com/etclabscore/core-geth/pull/369)). The notes of the 2022-02-23 core developers call say the work stood like this.

> Support for Astor already integrated in Besu. There is a pull request for core-Geth (and blocks successfully mined on Astor), but some rearchitecting needed to make that clean enough to integrate.

Besu removed Astor with Ropsten, Kiln and Shandong in 23.1.0, merged on 2023-01-02. Its changelog calls them deprecated networks that now need a genesis file supplied by the user ([Besu PR 4869](https://github.com/besu-eth/besu/pull/4869)). ECIP-1049 was withdrawn on 2022-05-20 without reaching mainnet, and the ethereum-lists registry now gives chain ID 212 to an unrelated network ([eip155-212](https://github.com/ethereum-lists/chains/blob/master/_data/chains/eip155-212.json)).
