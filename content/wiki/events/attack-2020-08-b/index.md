---
title: Third 51% Attack
summary: A reorg of 4,236 blocks. 238,306 ETC (about $1.68M) is double spent out of 465,444 ETC attempted.
status: stub
kind: incident
chain: etc
date: 2020-08-05
time: 11:50
dateEnd: 2020-08-06
block: 10935623
blockEnd: 10939858
reorgDepth: 4236
doubleSpent:
  etc: 238306
  usd: 1680000
sources:
  - {url: https://bitquery.io/blog/ethereum-classic-attack-8-august-catch-me-if-you-can, title: "Ethereum Classic Attack 8 August: Catch Me if You Can"}
  - {url: https://www.coindesk.com/markets/2020/08/29/ethereum-classic-hit-by-third-51-attack-in-a-month, title: Ethereum Classic Hit by Third 51% Attack in a Month, date: 2020-08-29}
seeAlso: [attack-2020-08-a, attack-2020-08-c, mess-on, ecip-1100, bitfinex, core-devs-choose-mess]
---

The attacker of 2020-07-31 struck again with ETC left over from the first attack. Its miner produced its first hidden block at 11:50 UTC on 2020-08-05 and published the chain at 02:54 UTC on 2020-08-06, after 15 hours and 6 minutes. The reorg replaced 4,236 blocks, from 10935623 to 10939858 ([Bitquery](https://bitquery.io/blog/ethereum-classic-attack-8-august-catch-me-if-you-can)).

Seven transfers worth 465,444 ETC were placed in the hidden blocks. Bitquery counted at least 238,306 ETC (about $1.68M) as double spent, including about 143,000 ETC deposited at Bitfinex. Bitquery suggested the hashpower came from [[nicehash-marketplace|NiceHash]] again.
