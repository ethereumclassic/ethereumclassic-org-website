---
title: HeroMiners
summary: A multi-coin mining pool with an Etchash pool for ETC at a 0.9% fee, proportional payouts every two hours from 0.01 ETC, and a solo mode.
status: stub
categories: [pool]
links:
  - {kind: homepage, url: https://etc.herominers.com/}
pool:
  fee: 0.9
  payoutScheme: [PROP, SOLO]
  minPayout: 0.01
  regions: [Europe, North America, South America, Asia, Oceania]
  stratum: [stratum+tcp://de.etc.herominers.com:1150]
sources:
  - {url: https://etc.herominers.com/, title: HeroMiners Ethereum Classic pool}
  - {url: https://etc.herominers.com/api/stats, title: HeroMiners ETC pool API stats}
---

HeroMiners' ETC pool runs on Etchash with a 0.9% fee, proportional payouts every two hours from 0.01 ETC, and solo mining through a "solo:" prefix on the wallet address ([stats](https://etc.herominers.com/api/stats)). It has servers in Europe, the Americas, Asia and Australia.
