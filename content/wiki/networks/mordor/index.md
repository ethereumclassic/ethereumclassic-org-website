---
title: Mordor Testnet
summary: The main Ethereum Classic testnet, a proof-of-work Etchash chain with chain ID 63, launched in October 2019 to replace Morden, Kensington and Nazgul.
keywords: [testnet, testnets]
status: draft
chainId: 63
networkId: 7
testnet: true
endpoints:
  - {url: https://rpc.mordor.etccooperative.org, kind: http, archive: true}
  - {url: https://0xrpc.io/mordor, kind: http}
  - {url: https://geth-mordor.etc-network.info, kind: http}
  - {url: https://63.rpc.thirdweb.com, kind: http, archive: true}
  - {url: https://etc-mordor.blockscout.com/api/eth-rpc, kind: http}
sources:
  - https://chainlist.org/chain/63
  - https://raw.githubusercontent.com/ethereum-lists/chains/master/_data/chains/eip155-63.json
  - {url: https://ethereumclassic.org/blog/2019-10-04-mordor-testnet-launch, title: Mordor Testnet Launch, date: 2019-10-04}
  - {url: https://ethereumclassic.org/blog/2023-06-13-using-the-etc-testnet-mordor, title: "Using the Ethereum Classic Testnet, Mordor", date: 2023-06-13}
  - {url: https://ethereumclassic.org/blog/2023-07-26-ethereum-classic-list-of-public-endpoints, title: Ethereum Classic List of Public Endpoints, date: 2023-07-26}
  - https://etc-mordor.blockscout.com/block/0
  - https://github.com/mordortestnet
relations:
  supersedes: [morden, kensington, nazgul]
---

Mordor was announced on 2019-10-04 as a fair-launch Ethash proof-of-work testnet supported by all ETC clients, meant to replace the [[morden|Morden]], [[kensington|Kensington]] and [[nazgul|Nazgul]] testnets ([launch post](https://ethereumclassic.org/blog/2019-10-04-mordor-testnet-launch)). Its genesis block is dated 2019-10-03 22:31 UTC ([block 0](https://etc-mordor.blockscout.com/block/0)). Like mainnet it now mines with Etchash, and ETC upgrades activate on Mordor before they reach [[mainnet]].

The coin is Mordor Ether (METC), handed out by volunteer faucets or mined locally with `geth --mordor --mine` in Core-Geth ([testnet guide](https://ethereumclassic.org/blog/2023-06-13-using-the-etc-testnet-mordor)). The ETC Cooperative runs the public endpoint `https://rpc.mordor.etccooperative.org`, and [[0xrpc]], [[etc-network-info]], [[thirdweb]] and [[blockscout-api-rpc|Blockscout]] offer keyless ones. [[tatum]], [[swiftnodes]], [[getblock]] and [[routemesh]] serve Mordor behind a free key or a tight rate limit. Blockscout runs an [explorer](https://etc-mordor.blockscout.com). Faucets listed in ethereum-lists are [HebeSwap](https://easy.hebeswap.com/#/faucet) and [faucet.mordortest.net](https://faucet.mordortest.net). Configuration lives at [github.com/mordortestnet](https://github.com/mordortestnet).

The retired [[kotti]] proof-of-authority testnet ran alongside Mordor until Core-Geth dropped it in July 2023.
