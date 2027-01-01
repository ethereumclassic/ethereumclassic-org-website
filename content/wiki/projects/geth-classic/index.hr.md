---
summary: ETC klijent na jeziku Go koji razvija Diego LL, prati izvorni go-ethereum i dodaje nativnu podršku za ETC mainnet (--classic) i Mordor.
aliases: [Go Ethereum Classic, Geth Classic, go-ethereum-classic]
translation: machine
---

Getc, skraćeno od Go Ethereum Classic, fork je [go-ethereuma](https://github.com/ethereum/go-ethereum) koji prati njegova aktualna izdanja i dodaje pravila Ethereum Classica i Mordora. Održava ga [[diego-ll]], kao i [[core-geth]], koji se temelji na starijem go-ethereumu. Izdanja Classic Getha od 2016. do 2019. potjecala su iz ranijeg, zasebnog forka.

Verzija v1.17.12-etc.1 objavljena je 2026-12-23 za Linux, macOS i Windows. Pri rudarenju cilja ograničenje gasa po bloku od 8 milijuna i dodaje `trace_` API. Pravila konsenzusa nisu se promijenila.

Podatkovni direktorij koji je Core-Geth stvorio sa zadanim postavkama otvara bez nove sinkronizacije, ali pri prvom pokretanju prepisuje spremljene postavke, stoga najprije napravite sigurnosnu kopiju direktorija. Zadajte `--datadir`, jer je zadana mapa ona koju koristi obični Geth. Pravila za Wasp ([ECIP-1132](https://ecips.ethereumclassic.org/ECIPs/ecip-1132)) nalaze se na grani `forks/wasp` i još nisu ni u jednom izdanju. Naredbe se nalaze na [stranici PQAI](/pqai/#geth-classic).
