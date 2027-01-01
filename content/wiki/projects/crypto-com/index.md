---
title: Crypto.com
summary: A centralized exchange that lists ETC spot pairs against USD and USDT and an ETCUSD perpetual contract.
status: stub
categories: [exchange]
links:
  - {kind: app, url: https://crypto.com/exchange/trade/ETC_USDT}
  - {kind: app, url: https://crypto.com/exchange/perpetual/ETCUSD-PERP}
  - {kind: app, url: https://crypto.com/exchange/trade/ETC_USD, label: ETC/USD spot}
exchange:
  kinds: [spot, derivatives]
  pairs: [ETC/USD, ETC/USDT, ETCUSD-PERP]
sources:
  - {url: https://api.crypto.com/exchange/v1/public/get-instruments, title: Crypto.com Exchange instruments API, date: 2026-10-28}
  - {url: https://api.crypto.com/exchange/v1/public/get-tickers?instrument_name=ETCUSD-PERP, title: Crypto.com Exchange ETCUSD-PERP ticker, date: 2026-10-28}
---
