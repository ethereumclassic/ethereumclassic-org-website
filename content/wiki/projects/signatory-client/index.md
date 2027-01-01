---
title: Signatory Client
summary: A do-it-yourself wallet GUI written in React that signs through a local Signatory server over OpenRPC, forked from an ETC Labs hardware wallet bounty repo.
status: stub
categories: [wallet]
links:
  - {kind: repo, url: https://github.com/kelonye/signatory-client}
platforms: [hardware]
trust:
  openSource:
    repo: https://github.com/kelonye/signatory-client
    license: Apache-2.0
lifecycle:
  status: retired
  since: 2022-05-22
wallet:
  kinds: [hardware]
  custody: self
sources:
  - {url: https://github.com/kelonye/signatory-client, title: signatory-client on GitHub}
  - {url: https://github.com/etclabscore/Bounty-DIY-hardware-wallet, title: ETC Labs DIY hardware wallet bounty repo}
---

Signatory Client is a fork of the ETC Labs repository for a DIY hardware wallet bounty ([bounty repo](https://github.com/etclabscore/Bounty-DIY-hardware-wallet)). It is a React app, modelled on MyCrypto, that talks to a Signatory server on the user's own machine over OpenRPC. It creates accounts or imports them from mnemonics and keystore files, signs and verifies messages, sends transactions and ERC-20 tokens, and calls contracts. It runs under Docker and is Apache-2.0 licensed ([repo](https://github.com/kelonye/signatory-client)).
