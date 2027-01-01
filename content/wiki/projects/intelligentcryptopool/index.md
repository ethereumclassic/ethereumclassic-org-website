---
title: IntelligentCryptoPool
aliases: [IntelligentPool]
summary: "A small multi-coin mining pool with an Etchash pool for ETC over TLS, a 0.5% fee and a 0.1 ETC minimum payout."
status: draft
categories: [pool]
links:
  - {kind: homepage, url: https://intelligentcryptopool.com/}
  - {kind: docs, url: https://intelligentcryptopool.com/guides/etc-mining, label: ETC setup guide}
  - {kind: app, url: https://intelligentcryptopool.com/status, label: Pool status}
pool:
  fee: 0.5
  payoutScheme: [SOLO, PROP]
  minPayout: 0.1
  stratum: [stratum+ssl://stratum.intelligentcryptopool.com:3335]
sources:
  - {url: https://intelligentcryptopool.com/guides/etc-mining, title: IntelligentCryptoPool Ethereum Classic guide, date: 2026-12-31}
  - {url: https://intelligentcryptopool.com/guides/miner-settings, title: IntelligentCryptoPool miner settings, date: 2026-12-31}
  - {url: https://intelligentcryptopool.com/v1/pool/public-stats, title: IntelligentCryptoPool public statistics, date: 2026-12-31}
  - https://github.com/ethereumclassic/ethereumclassic.github.io/pull/1714
added: 2026-12-31
---

IntelligentCryptoPool mines ETC, Ravencoin, Vertcoin and Pearl. With fewer than three independent active users a miner works solo, and rewards are shared in proportion to work above that ([ETC guide](https://intelligentcryptopool.com/guides/etc-mining)). On 2026-12-31 its own [statistics](https://intelligentcryptopool.com/v1/pool/public-stats) showed the ETC pool offline since 2026-12-28, with no miners and no ETC rewards yet. Check the [pool status](https://intelligentcryptopool.com/status) before pointing a miner at it.
