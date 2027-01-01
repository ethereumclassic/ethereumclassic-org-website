---
title: Core Devs Call 14 schickt MESS in den Test
summary: Am 2020-09-25 setzte der Core Devs Call 14 ECBP-1100 (MESS) mit einem Testblock auf Mordor auf aktiv, während PirlGuard und VeriBlock übersprungen und Bitcoin-Merged-Mining sowie Checkpointing diskutiert wurden.
aliases: [Core Devs Call 14]
caption: MESS geht nach wochenlangen Calls zur Angriffsabwehr auf Mordor.
translation: machine
---

Nach den Angriffen vom August 2020 (darunter [[attack-2020-08-c]]) hielten die Core-Entwickler eine Reihe von Calls ab. Ein Treasury-Call am 2020-08-13 hatte den Treasury-Vorschlag von IOHK auf der Tagesordnung ([ethereumclassic.org](https://ethereumclassic.org/blog/2020-08-13-core-devs-call-treasury-discussions-initial/)). Die Calls am 2020-08-20 und 2020-08-28 befassten sich mit Änderungen am Mining-Algorithmus und weiteren Vorschlägen gegen 51-%-Angriffe. Am 2020-08-28 wurde RandomX abgelehnt, die Vorschläge zu Keccak256 und SHA3 kamen in den Last Call, und Checkpointing ([[ecip-1097]]) wurde übersprungen, weil IOHK nicht teilnahm ([GitHub](https://github.com/ethereumclassic/ECIPs/issues/333)). [[etc-labs]] legte einen eigenen Plan mit defensivem Mining und einem „Finality-Arbitration-System“ namens Permapoint vor ([The Block](https://www.theblock.co/news/business/2020-08-20-etc-labs-strategy-51-pct-attacks-75437)).

Call 14 fand am 2020-09-25 um 16:00 UTC statt. [[talha-cross]] veröffentlichte die Notizen.

> ECBP 1100 wurde im Testnet „messnet“ demonstriert, es wird mit einer Mordor-Blocknummer zum Testen auf „active“ gesetzt, die Mainnet-Entscheidung hängt vom Fortschritt im Testnet ab, noch keine Mainnet-Blocknummer

PirlGuard ([[ecip-1092]]) „wurde übersprungen, niemand sprach sich dafür aus“. VeriBlock ([[ecip-1094]]) wurde bis zu einer Präsentation in der folgenden Woche übersprungen. Bitcoin-Merged-Mining ([[ecip-1096]]) wurde diskutiert. Checkpointing „erfordert entweder eine Hard Fork oder optional eine Soft Fork, wir müssten vertrauenswürdige Parteien für ein Komitee auswählen“ ([ethereumclassic.org](https://ethereumclassic.org/blog/2020-09-25-core-devs-call-51-attack-solutions/)). [[ecip-1099]] blieb mit neuen Blocknummern im Last Call ([GitHub](https://github.com/ethereumclassic/ECIPs/issues/362)). MESS erreichte das Mainnet am 2020-10-11 ([[mess-on]]).
