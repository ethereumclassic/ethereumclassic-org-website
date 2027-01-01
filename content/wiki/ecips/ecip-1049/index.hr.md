---
title: Promjena algoritma dokaza rada ETC-a u Keccak256
summary: Predlagao je zamjenu dokaza rada Etchash na ETC-u algoritmom Keccak-256 bez DAG-a. O njemu se raspravljalo od 2019., a povučen je 2022-05-20 bez konsenzusa.
aliases: [ECIP-1049]
translation: machine
---

ECIP-1049 potječe iz pera Alexandera Tsankova i otvoren je u siječnju 2019., nakon napada od 51% iz tog mjeseca. Bob Summerwill naveden je kao koautor. Njime bi se Ethash, poslije Etchash, zamijenio algoritmom Keccak-256 bez DAG-a. Tekst tvrdi da bi zaseban algoritam izgradio namjensku bazu rudara ETC-a, da bi bilo teže dovesti unajmljenu snagu rudarenja s Ethereuma i da bi ugovori mogli provjeravati zaglavlja blokova funkcijom `keccak256` koju već imaju.

Prijedlog je godinama izazivao rasprave, među ostalim i na [pozivu Core Devs 2022-02-23](https://ethereumclassic.org/blog/2022-02-23-core-devs-call-22-ecip-1049-call-results). Bob Summerwill povukao ga je u [PR 486](https://github.com/ethereumclassic/ECIPs/pull/486), spojenom 2022-05-20, navodeći da nema aktivnog rada ni jasnog konsenzusa te da je propuštena prilika prije Ethereumova prelaska na dokaz uloga. [[ecip-1095]], varijanta s običnim SHA3-256 iz 2020., navodi da zamjenjuje ECIP-1049.
