---
title: AethelBlock
summary: "A multi-coin mining pool with PPLNS and SOLO Etchash pools for ETC, a 1% fee and a 0.1 ETC minimum payout."
status: draft
categories: [pool]
links:
  - {kind: homepage, url: https://aethelblock.com/}
  - {kind: app, url: "https://aethelblock.com/ethereum-classic/?lang=en", label: ETC pool}
pool:
  fee: 1
  payoutScheme: [PPLNS, SOLO]
  minPayout: 0.1
  stratum: [stratum+tcp://etc-pool.aethelblock.com:3074, stratum+tcp://etc-solo.aethelblock.com:3075]
sources:
  - {url: "https://aethelblock.com/ethereum-classic/?lang=en", title: AethelBlock Ethereum Classic pool, date: 2026-12-31}
  - {url: https://aethelblock.com/api/pools, title: AethelBlock pool API, date: 2026-12-31}
  - https://github.com/ethereumclassic/ethereumclassic.github.io/issues/1711
added: 2026-12-31
---

AethelBlock runs two ETC pools, PPLNS on port 3074 and SOLO on port 3075. Payouts go out every hour once a balance reaches 0.1 ETC, and rewards mature after 120 confirmations ([ETC pool](https://aethelblock.com/ethereum-classic/?lang=en)). As of 2026-12-31 neither pool had any connected miners or had found an ETC block ([pool API](https://aethelblock.com/api/pools)).
