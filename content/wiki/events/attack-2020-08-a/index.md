---
title: Second 51% Attack
summary: Bitfly reports a reorg of 3,693 blocks. The attacker double spends 807,260 ETC (about $5.6M) with hashpower rented for about 17.5 BTC.
status: draft
kind: incident
chain: etc
date: 2020-07-31
time: 16:36
dateEnd: 2020-08-01
block: 10904146
blockEnd: 10907761
caption: Three attacks in a month, the deepest over 7,000 blocks.
reorgDepth: 3693
doubleSpent:
  etc: 807260
  usd: 5600000
sources:
  - {url: https://bitquery.io/blog/attacker-stole-807k-etc-in-ethereum-classic-51-attack, title: Attacker Stole 807K ETC in Ethereum Classic 51% Attack}
  - {url: https://www.coindesk.com/markets/2020/08/29/ethereum-classic-hit-by-third-51-attack-in-a-month, title: Ethereum Classic Hit by Third 51% Attack in a Month, date: 2020-08-29}
seeAlso: [attack-2020-08-b, attack-2020-08-c, attack-2019-01, mess-on, ecip-1100, openethereum-drops-etc, core-devs-choose-mess]
---

Bitquery traced the attack. Between 2020-07-29 and 2020-07-31 the attacker withdrew about 807,000 ETC from an exchange into five wallets. At 16:36 UTC on 2020-07-31 it began mining a private chain with hashpower bought on [[nicehash-marketplace|NiceHash]] for about 17.5 BTC, and moved the same coins to its own wallets inside unpublished blocks. While the public chain sent the funds back to the exchange, the attacker kept mining, then published its private blocks at 04:53 UTC on 2020-08-01. The reorg undid 807,260 ETC (about $5.6M) of deposits ([Bitquery](https://bitquery.io/blog/attacker-stole-807k-etc-in-ethereum-classic-51-attack)). Bitquery identified the exchange as OKEx.

The mining company Bitfly detected the reorg ([CoinDesk](https://www.coindesk.com/markets/2020/08/29/ethereum-classic-hit-by-third-51-attack-in-a-month)).
