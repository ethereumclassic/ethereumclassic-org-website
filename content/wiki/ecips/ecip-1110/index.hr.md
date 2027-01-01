---
title: Deaktivacija MESS-a (Modified Exponential Subjective Scoring)
summary: Isključio je MESS (ECBP-1100) u Core-Gethu po zadanim postavkama na bloku 19.250.000, bloku forka Spiral, nakon Ethereumova prelaska na dokaz uloga.
aliases: [ECIP-1110, ECBP-1110]
translation: machine
---

Iz pera [[meowsbits]] potječe ECIP-1110 od 2023-09-17. MESS ([[ecip-1100]]) dodan je 2020. kao privremena zaštita od dubokih reorganizacija, u vrijeme kada se mnogo veći Ethereumov Ethash hashrate mogao usmjeriti protiv ETC-a. ECIP tvrdi da je ETC nakon Ethereumova prelaska na dokaz uloga u rujnu 2022. držao oko 85% preostalog kompatibilnog hashratea, pa je cijena zadržavanja subjektivnog pravila odabira lanca nadmašila rizik koji je pokrivalo.

MESS je po zadanim postavkama deaktiviran na bloku 19.250.000 na mainnetu, zajedno sa [[spiral]], i na bloku 10.400.000 na Mordoru. [[core-geth]] v1.12.17 donosi tu izmjenu zajedno sa zastavicom za nadjačavanje, `--override.ecbp1100-deactivate`. Core-Geth bio je jedini klijent koji je implementirao MESS, pa drugi klijenti nisu trebali izmjene. ECIP-1100 ima status Replaced jer ga je zamijenio ovaj ECIP, koji ima status Active.
