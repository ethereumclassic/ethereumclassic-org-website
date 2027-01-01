---
title: WoolyPooly
summary: A multi-coin mining pool with an ETC pool on PPLNS and SOLO, a 0.9% fee and a 0.1 ETC minimum payout.
status: stub
categories: [pool]
links:
  - {kind: homepage, url: https://woolypooly.com/#/coin/etc}
  - {kind: app, url: https://woolypooly.com/en/coin/etc, label: ETC pool}
pool:
  fee: 0.9
  payoutScheme: [PPLNS, SOLO]
  minPayout: 0.1
  regions: [North America, Europe, Turkey, Brazil, Asia, China, Russia, Australia]
  stratum: [pool.woolypooly.com:35000]
sources:
  - {url: https://woolypooly.com/en/coin/etc, title: WoolyPooly ETC pool}
  - {url: https://api.woolypooly.com/api/etc-1/stats, title: WoolyPooly ETC stats API, date: 2026-10-28}
---

WoolyPooly's ETC pool charges 0.9% and pays automatically once a miner reaches 0.1 ETC, on a modified PPLNS scheme or SOLO. Miners connect to one stratum address, pool.woolypooly.com:35000, which routes to servers in the US, Europe, Turkey, Brazil, Asia, China, Russia and Australia ([pool page](https://woolypooly.com/en/coin/etc)).
