---
title: CrazyPool
summary: A multi-coin mining pool that runs an Etchash pool for ETC at etc.crazypool.org with a 1% fee and stratum servers in Europe, the US and Asia.
iconBackground: dark
status: stub
categories: [pool]
links:
  - {kind: homepage, url: https://crazypool.org/}
  - {kind: app, url: https://etc.crazypool.org/, label: ETC pool}
pool:
  fee: 1
  regions: [Europe, North America, Asia]
  stratum: [stratum+tcp://eu.crazypool.org:3333, stratum+tcp://us.crazypool.org:3333, stratum+tcp://asia.crazypool.org:3333]
sources:
  - {url: https://etc.crazypool.org/, title: CrazyPool ETC pool}
  - {url: https://etc.crazypool.org/api/stats, title: CrazyPool ETC pool stats API, date: 2026-10-28}
  - {url: https://minerstat.com/pools/crazypool, title: minerstat CrazyPool listing}
  - {url: https://bitcointalk.org/index.php?topic=5179114.0, title: "[ANN][POOL] CrazyPool.org on Bitcointalk"}
---

CrazyPool announced itself on Bitcointalk in 2019 as a PPLNS, SOLO and PPS pool for several Ethash coins, ETC among them ([announcement](https://bitcointalk.org/index.php?topic=5179114.0)). Its ETC pool runs at [etc.crazypool.org](https://etc.crazypool.org/) with a 1% fee and stratum hosts eu.crazypool.org, us.crazypool.org and asia.crazypool.org on port 3333. minerstat gives a 0.01 ETC minimum payout ([minerstat](https://minerstat.com/pools/crazypool)).
