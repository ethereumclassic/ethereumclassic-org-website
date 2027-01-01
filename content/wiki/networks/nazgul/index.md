---
title: Nazgul Testnet
summary: A temporary Ethash proof-of-work testnet from August 2019, run with Whiteblock to stress-test the Atlantis upgrade and replaced by Mordor that October.
status: draft
chainId: 1447
networkId: 88
testnet: true
lifecycle:
  status: retired
  since: 2019-10
  note: Mordor replaced it.
sources:
  - {url: https://github.com/eth-classic/nazgul, title: eth-classic/nazgul}
  - {url: https://github.com/eth-classic/nazgul/blob/master/parity.json, title: Nazgul chain spec for Parity Ethereum}
  - {url: https://ethereumclassic.org/blog/2019-10-04-mordor-testnet-launch, title: Mordor Testnet Launch, date: 2019-10-04}
  - {url: https://github.com/eth-classic/fork.nazgul.etc, title: Nazgul Atlantis chain state}
---

Nazgul was a short-lived proof-of-work testnet built to put load on [[atlantis]] before it reached mainnet. Its configuration went up in the [eth-classic/nazgul](https://github.com/eth-classic/nazgul) repository on 2019-08-20, with Atlantis active from block 0. The [Mordor launch post](https://ethereumclassic.org/blog/2019-10-04-mordor-testnet-launch) describes it like this.

> 2019 Genesis, Ethash Proof-of-Work, Görli Testnet Initiative & Whiteblock, Stress-testing of `Atlantis`, Temporary testnet

The chain specs give chain ID 1447 and network ID 88 ([Parity chain spec](https://github.com/eth-classic/nazgul/blob/master/parity.json)). It needed Parity Ethereum 2.5.6, Geth Classic 6.0.8 or Multi-Geth 1.9.2. A separate repository keeps a [snapshot of its chain state](https://github.com/eth-classic/fork.nazgul.etc).

In October 2019 the repository was updated to say that [[mordor]] had replaced it.
