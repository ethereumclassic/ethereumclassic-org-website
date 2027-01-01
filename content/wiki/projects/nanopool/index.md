---
title: Nanopool
summary: A multi-coin mining pool with an Etchash pool for ETC, paying PPLNS at a 1% fee with a default payout of 1 ETC, adjustable down to 0.1 ETC.
status: stub
categories: [pool]
links:
  - {kind: homepage, url: https://etc.nanopool.org/}
lifecycle:
  status: retired
pool:
  fee: 1
  payoutScheme: [PPLNS]
  minPayout: 0.1
  stratum: [stratum+tcp://etc-eu1.nanopool.org:10100, stratum+ssl://etc-eu1.nanopool.org:10143]
sources:
  - {url: https://help.nanopool.org/hc/en-us/articles/4896633442845-Pool-information, title: Nanopool ETC pool information}
  - {url: https://minerstat.com/pools/nanopool/addresses, title: Nanopool on minerstat}
seeAlso: [nanominer]
---

Nanopool's ETC pool has used Etchash since 2020-11-28. It charges a 1% fee on a PPLNS scheme with a 60-minute window and pays several times a day with no payout commission. The default payout limit is 1 ETC, and miners can set it anywhere from 0.1 to 100 ETC. Blocks are confirmed after 100 blocks, and the pool recommends at least 5 MH/s ([pool information](https://help.nanopool.org/hc/en-us/articles/4896633442845-Pool-information)). The European server etc-eu1.nanopool.org takes stratum on port 10100 and SSL on 10143. Nanopool also publishes the nanominer software, see [[nanominer]].
