---
title: Tržište osnovne naknade s nagradama za rudare
summary: Tržište naknada EIP-1559 za ETC koje osnovnu naknadu isplaćuje rudarima kroz sljedeće blokove, bez spaljivanja, riznice i pametnih ugovora.
aliases: [ECIP-1120]
translation: machine
---

[[istora-mandiri]] i [[diego-ll]] izradili su ECIP-1120 2025-12-04, a u repozitorij ECIP-ova spojen je sa statusom Draft 2026-01-12 putem [pull requesta 547](https://github.com/ethereumclassic/ECIPs/pull/547). Preuzima tržište osnovne naknade EIP-1559 iz [[london]], s neobaveznim transakcijama tipa 2 i opkodom BASEFEE, a naslijeđene transakcije i dalje rade.

Umjesto spaljivanja osnovne naknade, svaki blok isplaćuje svojem rudaru udio osnovnih naknada prikupljenih kroz raspon ranijih blokova. To je oblik izglađivanja koji Tim Roughgarden opisuje u svojoj analizi EIP-1559. Rudari i dalje primaju subvenciju za blok prema [[ecip-1017]] i prioritetne naknade.

Privremeni parametri su ciljani gas od 8.000.000, početna osnovna naknada od 1 gwei, množitelj elastičnosti 4 (gornja granica gasa od 32.000.000) i pogled unatrag od 64 bloka s ravnomjernom raspodjelom. ECIP navodi da te vrijednosti prije konačne potvrde trebaju implementaciju u klijentima i testiranje, a istraživanje se prati na [ecip1120.dev](https://ecip1120.dev). Predstavljen je kao alternativa modelu riznice iz [[ecip-1111]].
