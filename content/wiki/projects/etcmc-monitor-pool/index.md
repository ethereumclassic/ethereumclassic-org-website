---
title: ETCMC Monitor Pool
summary: The ETCMCv2 Etchash mining pool for ETC, with PROP payouts, a 1% fee and a 0.5 ETC payout threshold. The old pool.etcmc-monitor.org address redirects to it.
status: stub
categories: [pool]
links:
  - {kind: homepage, url: https://pool.etcmc-monitor.org/}
  - {kind: app, url: https://pool.etcmc.xyz/, label: ETCMCv2 pool}
lifecycle:
  status: retired
  since: 2026-09-10
  note: No miners, and no block found since 2026-09-10
pool:
  fee: 1
  payoutScheme: [PROP]
  minPayout: 0.5
  stratum: [pool.etcmc.xyz:8008, pool.etcmc.xyz:8009, pool.etcmc.xyz:8010]
sources:
  - {url: https://pool.etcmc.xyz/, title: ETCMCv2 Mining Pool, date: 2026-10-28}
  - {url: https://www.etcmc.xyz/, title: ETCMCv2}
  - {url: https://pool.etcmc.xyz/api/stats, title: ETCMCv2 pool statistics, date: 2026-12-31}
  - {url: https://pool.etcmc.xyz/api/blocks, title: ETCMCv2 pool blocks, date: 2026-12-31}
relations:
  partOf: [etcmcv2]
---

pool.etcmc.xyz is the ETCMCv2 mining pool for Ethereum Classic, and the old pool.etcmc-monitor.org address redirects to it. It pays on PROP with a 1% fee and a 0.5 ETC payout threshold ([pool](https://pool.etcmc.xyz/)).

On 2026-12-31 the pool was online but had [no miners](https://pool.etcmc.xyz/api/stats). Its [last block](https://pool.etcmc.xyz/api/blocks) was found on 2026-09-10.
