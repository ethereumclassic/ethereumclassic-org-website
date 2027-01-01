---
summary: Go klijent za Ethereum Classic i testnu mrežu Mordor, nastavak go-ethereuma koji spaja izvorna izdanja, a održava ga Diego LL.
translation: machine
---

Core-Geth je nastavak [go-ethereuma](https://github.com/ethereum/go-ethereum) koji zadržava izvorni RPC, CLI i raspored pohrane, a dodaje konfiguraciju za Ethereum Classic, testnu mrežu Mordor i druge lance s dokazom rada. Ethereum Classic Core najavio ga je 2020-03-05 kao distribuciju go-ethereuma. Dana 2020-05-21 ETC Labs Core objavio je vodič za operatere čvorova koji prelaze s Parityja na Core-Geth.

[[etc-cooperative]] je 2021-12-22 objavio da financira razvoj Core-Getha. Klijent danas održava [[diego-ll]]. Izdanja se objavljuju iz repozitorija `etclabscore/core-geth` pod licencom LGPL-3.0, s buildovima za Linux, macOS, Windows i nekoliko ARM platformi. Najnovije izdanje u trenutku pisanja je v1.12.23, objavljeno 2026-08-14, koje preuzima odgođeno dekodiranje p2p poruka iz go-ethereuma.

Klijent se sinkronizira u načinu snap ili full, a punu povijest čuva uz `--gcmode archive`. Tekst [[ecip-1100]] koristi `etclabscore/core-geth` kao referentnu implementaciju MESS-a.

Rad na Waspu ([ECIP-1132](https://ecips.ethereumclassic.org/ECIPs/ecip-1132)) nalazi se na grani `forks/wasp` i do 2026-12-28 nije ušao ni u jedno izdanje. Većina čvorova na mreži pokreće Core-Geth, a na [stranici PQAI](/pqai/) nalaze se naredbe za preostala četiri.
