---
title: Ethereum Classic Mainnet
summary: The Ethereum Classic proof-of-work chain, chain ID 61, carrying the original Ethereum history from the 2015 genesis without the 2016 DAO fork.
keywords: [chain id, network id]
status: draft
chainId: 61
networkId: 1
testnet: false
sources:
  - https://chainlist.org/chain/61
  - https://raw.githubusercontent.com/ethereum-lists/chains/master/_data/chains/eip155-61.json
  - {url: https://blog.ethereum.org/2016/07/20/hard-fork-completed, title: Hard Fork Completed, date: 2016-07-20}
  - https://ecips.ethereumclassic.org/ECIPs/ecip-1099
  - {url: https://ethereumclassic.org/blog/2023-07-26-ethereum-classic-list-of-public-endpoints, title: Ethereum Classic List of Public Endpoints, date: 2023-07-26}
  - https://etc.blockscout.com
---

Ethereum Classic mainnet is an Ethereum Virtual Proof of Work blockchain, using the ETCHash algorithm (a modification of ETHash), with a Chain ID of 61.

The chain shares its genesis and first 1,919,999 blocks with Ethereum. At block 1,920,000 on 2016-07-20 Ethereum applied the [[dao-fork]] to return the DAO funds, and the nodes that refused it kept running as Ethereum Classic ([Ethereum Foundation post](https://blog.ethereum.org/2016/07/20/hard-fork-completed)).

Mining switched from Ethash to Etchash at block 11,700,000 on 2020-11-28 with the [[thanos]] upgrade, which doubled the epoch length in [[ecip-1099]]. The native coin is ETC with 18 decimals, and the network ID is 1 ([ethereum-lists](https://github.com/ethereum-lists/chains/blob/master/_data/chains/eip155-61.json)).

[Chainlist](https://chainlist.org/chain/61) keeps a current list of live endpoints. Block explorers include [Blockscout](https://etc.blockscout.com).
