---
title: Networks
summary: The Ethereum Classic mainnet, the Mordor testnet and the testnets that came before them, with chain IDs, and how to run a private network of your own for development.
keywords: [testnet, testnets]
status: draft
order: 3
sections:
  - title: Live Networks
    query:
      type: network
  - title: Retired Testnets
    description: Testnets that no longer run or that the maintained clients no longer support. They are listed for the record, and their chain IDs still turn up in old wallet settings and deployment files.
    query:
      type: network
      lifecycle: retired
redirectFrom: [/development/testnets, /testnets]
relations:
  partOf: [development]
---

Ethereum Classic has one mainnet, chain ID 61, and one public testnet, [[mordor]], chain ID 63. Mordor mines with Etchash like mainnet and gets every upgrade before mainnet does, so it is the place to try a contract in public before it goes live. Its coin has no value and comes from faucets, or from mining it yourself with `geth --mordor --mine` in Core-Geth.

For day-to-day work a public testnet is too slow. A private chain on your own machine mines a block the moment you send a transaction and can be thrown away and started again in seconds. [[local-devnet]] shows how to run one with Core-Geth or a local simulator, set to the same EVM rules as mainnet.

ETC keeps its EVM in line with Ethereum's, apart from a few edge cases, so contracts that work on an Ethereum testnet behave the same way on ETC. The difference shows up where an Ethereum upgrade has not been adopted on ETC yet. Test on Mordor before a mainnet release to catch those.

Before Mordor there were several ETC testnets at once. Mordor launched on 2019-10-04 to replace Morden, Kensington and Nazgul ([launch post](/blog/2019-10-04-mordor-testnet-launch/)), and Kotti, a proof-of-authority network, ran alongside it until 2023.

If a faucet is not working, ask for testnet funds in the dev-general room of the Ethereum Classic [Discord](/channels/). [[chainlist|Chainlist]] adds Mordor to a web3 wallet with its RPC endpoints and explorer ([Mordor on Chainlist](https://chainlist.org/chain/63)).
