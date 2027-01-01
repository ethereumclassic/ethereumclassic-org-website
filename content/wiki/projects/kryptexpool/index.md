---
title: KryptexPool
summary: A mining pool from Kryptex with an Etchash pool for ETC, paying PPS+ at a 1% fee with a 0.05 ETC minimum payout.
status: stub
categories: [pool]
links:
  - {kind: homepage, url: https://pool.kryptex.com/etc}
pool:
  fee: 1
  payoutScheme: [PPS+]
  minPayout: 0.05
  regions: [Europe, North America, South America, Singapore, Hong Kong, Russia, Middle East]
  stratum: [stratum+tcp://etc.kryptex.network:7033]
sources:
  - {url: https://pool.kryptex.com/etc, title: Kryptex Pool ETC}
---

Kryptex runs an ETC pool on the Etchash algorithm, paying on PPS+ with a 1% fee and a 0.05 ETC minimum payout ([pool page](https://pool.kryptex.com/etc)). It has a global endpoint at etc.kryptex.network plus regional servers in Europe, the US, Brazil, Singapore, Hong Kong, Russia and the UAE, on TCP port 7033 and SSL port 8033. Miners who sign in with a Kryptex username can have earnings converted to BTC, USDT or other coins.
