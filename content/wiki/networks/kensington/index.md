---
title: Kensington Testnet
summary: A short-lived Ethash proof-of-work testnet from June 2019, set up to try the Atlantis upgrade across clients and replaced by Mordor that October.
status: draft
chainId: 1337
networkId: 88
testnet: true
lifecycle:
  status: retired
  since: 2019-10
  note: Mordor replaced it.
sources:
  - {url: https://github.com/eth-classic/kensington, title: eth-classic/kensington}
  - {url: https://github.com/eth-classic/kensington/blob/master/mgeth.json, title: Kensington genesis for Multi-Geth}
  - {url: https://ethereumclassic.org/blog/2019-10-04-mordor-testnet-launch, title: Mordor Testnet Launch, date: 2019-10-04}
  - https://ecips.ethereumclassic.org/ECIPs/ecip-1054
---

Kensington was a temporary proof-of-work testnet for trying [[atlantis]] before mainnet. Its configuration files were pushed to the [eth-classic/kensington](https://github.com/eth-classic/kensington) repository on 2019-06-04, with Atlantis set for block 100 ([ECIP-1054](https://ecips.ethereumclassic.org/ECIPs/ecip-1054)).

The [Mordor launch post](https://ethereumclassic.org/blog/2019-10-04-mordor-testnet-launch) lists it this way.

> 2019 Genesis, Ethash Proof-of-Work, Görli Testnet Initiative & ChainSafe, Ad-Hoc testing of `Atlantis`, Morden - Starting Nonce = Kensington, All-clients support

The genesis files give chain ID 1337 and network ID 88 ([Multi-Geth genesis](https://github.com/eth-classic/kensington/blob/master/mgeth.json)). Chain ID 1337 is also the default of several local development chains, so a wallet that still has Kensington saved will confuse the two. Parity Ethereum 2.4.7, Geth Classic 6.0.6 and Multi-Geth 1.9.1 or later could join it.

In October 2019 the repository was updated to say that [[mordor]] had replaced it.
