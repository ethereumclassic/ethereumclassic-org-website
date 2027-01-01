---
title: Poloniex
summary: A centralised exchange with an ETC/USDT spot market that supports cross margin. It has no ETC perpetual.
iconBackground: light
status: stub
categories: [exchange]
links:
  - {kind: app, url: https://www.poloniex.com/trade/ETC_USDT, label: ETC/USDT spot}
exchange:
  kinds: [spot, derivatives]
  pairs: [ETC/USDT]
sources:
  - {url: https://api.poloniex.com/markets/ETC_USDT, title: Poloniex API ETC_USDT market, date: 2026-10-28}
  - {url: https://api.poloniex.com/v3/market/allInstruments, title: Poloniex futures instruments, date: 2026-10-28}
---

Poloniex has an [ETC/USDT spot market](https://www.poloniex.com/trade/ETC_USDT) with cross margin up to 3x ([market](https://api.poloniex.com/markets/ETC_USDT)). It has no ETC perpetual ([instruments](https://api.poloniex.com/v3/market/allInstruments)).
