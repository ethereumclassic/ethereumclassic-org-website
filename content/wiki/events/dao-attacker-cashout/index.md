---
title: The DAO Attacker Cashes Out ETC
summary: On 2016-10-26 the DAO attacker began swapping his ETC for bitcoin through ShapeShift in chunks of about 2,333 ETC, and over two months obtained 282 BTC before giving up with 3.4 million ETC left.
status: draft
kind: incident
chain: etc
date: 2016-10-26
caption: The DAO attacker swaps ETC for bitcoin through ShapeShift.
sources:
  - {url: https://www.coindesk.com/markets/2016/10/27/the-plot-thickens-as-dao-attacker-trades-stolen-funds-for-bitcoin, title: The Plot Thickens As DAO Attacker Trades Stolen Funds for Bitcoin, date: 2016-10-27}
  - {url: https://www.ccn.com/dao-hacker-cashes/, title: The DAO Hacker Cashes Out, date: 2016-10-28}
  - {url: https://www.forbes.com/sites/laurashin/2022/02/22/exclusive-austrian-programmer-and-ex-crypto-ceo-likely-stole-11-billion-of-ether/, title: "Exclusive: Austrian Programmer And Ex Crypto CEO Likely Stole $11 Billion Of Ether", date: 2022-02-22}
  - {url: https://blog.bitmex.com/revisiting-the-dao/, title: "Revisiting \"The DAO\"", date: 2017-11-22}
seeAlso: [dao-hack, dao-funds-unlock, dao-attacker-report]
---

On 2016-10-26 the attacker behind the [[dao-hack]] made his first attempt to cash out. Bok Khoo of Bok Consulting traced the funds and found them split into chunks of 2,333 ETC to get around ShapeShift's limits, then used the ShapeShift API to confirm they had been converted to bitcoin. More than $3.5m in ETC stayed at `0x5e8f0e63e7614c47079a41ad4c37be7def06df5a` ([CoinDesk](https://www.coindesk.com/markets/2016/10/27/the-plot-thickens-as-dao-attacker-trades-stolen-funds-for-bitcoin)). CCN, citing Bok Consulting, said the attacker divided 106,100 ETC into amounts of about 2,333 ETC and turned almost 100,000 ETC into 144.92992187 BTC. It also said ETC's price fell by more than 7% at one point on 2016-10-28 ([CCN](https://www.ccn.com/dao-hacker-cashes/)).

BitMEX Research counted about 0.3 million ETC moved through many accounts from 2016-10-25 to 2016-12-07 ([BitMEX Research](https://blog.bitmex.com/revisiting-the-dao/)). Laura Shin wrote in 2022 that over two months the attacker obtained 282 bitcoins, then worth $232,000. Then, "perhaps because ShapeShift frequently blocked their attempted trades", he gave up and left 3.4 million ETC behind ([Forbes](https://www.forbes.com/sites/laurashin/2022/02/22/exclusive-austrian-programmer-and-ex-crypto-ceo-likely-stole-11-billion-of-ether/)). Her trace of these trades led to [[dao-attacker-report]].
