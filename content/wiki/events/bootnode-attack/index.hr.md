---
title: Napad na bootnodeove iznuđuje hitnu zakrpu za Core-Geth
summary: Core-Geth v1.12.21 (Aegis) objavljen je 2026-03-18 kao hitna zakrpa protiv napada koji je neispravnim ECIES rukovanjima ETC-ove bootnodeove tjerao u neprekidno rušenje.
caption: Core-Geth v1.12.21 krpa napad koji ruši bootnodeove.
translation: machine
---

[[core-geth]] v1.12.21, nazvan Aegis, objavljen je 2026-03-18 u 23:26 UTC kao „hitna zakrpa za aktivni napad na bootnodeove Ethereum Classica”. Zlonamjerni P2P promet iskorištavao je nedostatak provjere ulaznih podataka u putu ECIES rukovanja, „zbog čega su se čvorovi neprestano rušili pri ponovnom pokretanju”. Izdanje je preuzelo tri popravka iz go-ethereuma, a to su ispravljena najmanja duljina šifriranog teksta, provjera da udaljeni javni ključ leži na očekivanoj krivulji i ograničenje od 2 KB za RLPx poruke rukovanja. Nije donijelo nikakve izmjene konsenzusa ([Aegis](https://github.com/etclabscore/core-geth/releases/tag/v1.12.21)).

Prethodno izdanje, v1.12.20, bilo je od 2024-06-10 ([Prophasis](https://github.com/etclabscore/core-geth/releases/tag/v1.12.20)). go-ethereum objavio je sigurnosna upozorenja za rušenje (CVE-2026-22862) 2026-01-13, a za propust s nevažećom krivuljom (CVE-2026-26315) 2026-02-18 ([GHSA-mr7q-c9w9-wh4h](https://github.com/advisories/GHSA-mr7q-c9w9-wh4h), [GHSA-m6j8-rg6r-7mv8](https://github.com/advisories/GHSA-m6j8-rg6r-7mv8)).

Stranica o sigurnosnoj reviziji na ethereumclassic.com navodi da je ta linija „provela 21 mjesec bez sigurnosnog održavanja”, da su održavatelji iz etclabscorea v1.12.21 pripremili otprilike pet sati nakon prijave napada, na temelju popravaka koje su temeljni programeri ETC-a privatno otkrili, te da su u njemu ostala četiri poznata CVE-a otvorena. Zatim su 2026-03-28 stigli v1.12.22, a 2026-09-14 v1.13.0 iz repozitorija ethereumclassic/core-geth ([sigurnosne revizije Core-Getha](https://ethereumclassic.com/build/clients/core-geth-security-audit)).
