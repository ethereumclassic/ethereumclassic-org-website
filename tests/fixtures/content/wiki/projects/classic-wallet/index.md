---
title: Classic Wallet
summary: A made-up wallet with its own RPC endpoint, for the fixture.
categories: [wallet, rpc]
platforms: [web]
wallet:
  custody: self
  kinds: [web]
rpc:
  endpoints:
    - { url: https://rpc.example.org, network: mainnet }
  archive: false
relations:
  maintainedBy: [jane-doe]
  forkOf: [core-geth]
---

Classic Wallet started as a fork of [[core-geth]]'s account manager.
