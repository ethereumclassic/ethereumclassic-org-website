---
title: First 51% Attack
summary: From 2019-01-05 to 2019-01-08 an attacker reorganised ETC fifteen times, with twelve reorgs double spending a total of 219,500 ETC (about $1.1M).
status: stub
kind: incident
chain: etc
date: 2019-01-05
dateEnd: 2019-01-08
block: 7245623
blockEnd: 7261690
caption: Fifteen deep reorgs over four days.
reorgDepth: 123
doubleSpent:
  etc: 219500
  usd: 1100000
sources:
  - https://blog.coinbase.com/ethereum-classic-etc-is-currently-being-51-attacked-33be13ce32de
  - {url: https://www.coinbase.com/blog/deep-chain-reorganization-detected-on-ethereum-classic-etc, title: Deep Chain Reorganization Detected on Ethereum Classic (ETC), date: 2019-01-07}
  - {url: https://www.coindesk.com/markets/2019/01/14/exchange-says-51-attacker-returned-100k-worth-of-ethereum-classic, title: Exchange Says 51% Attacker Returned $100K-Worth of Ethereum Classic, date: 2019-01-14}
  - {url: https://medium.com/@slowmist/the-analysis-of-etc-51-attack-from-slowmist-team-728596d76ead, title: The Analysis of ETC 51% Attack from SlowMist Team}
seeAlso: [attack-2020-08-a, gate-io, coinbase, summerwill-director]
---

Coinbase saw the first deep reorganisation on 2019-01-05, with a common ancestor at block 7245623, and paused ETC sends and receives. Its update of 2019-01-07 counted 15 reorganisations, 12 of them with double spends totalling 219,500 ETC (about $1.1M). No Coinbase accounts lost funds ([Coinbase](https://www.coinbase.com/blog/deep-chain-reorganization-detected-on-ethereum-classic-etc)). Coinbase re-enabled ETC sends and receives on 2019-03-11.

Gate.io was one of the exchanges hit. It said on 2019-01-12 that the attacker had sent back about $100K worth of ETC on 2019-01-10, and it raised its ETC confirmation requirement from 500 to 4,000 blocks ([CoinDesk](https://www.coindesk.com/markets/2019/01/14/exchange-says-51-attacker-returned-100k-worth-of-ethereum-classic)).
