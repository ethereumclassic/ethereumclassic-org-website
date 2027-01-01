---
title: MESS wird abgeschaltet
summary: ECIP-1110 schaltet die Reorg-Strafe beim Spiral-Block ab, mit der Begründung, dass ETC inzwischen etwa 85 % der Hashrate hält, die die Chain minen könnte.
aliases: [Abschaltung von MESS]
translation: machine
---

[[ecip-1110]] schaltete MESS ([[ecip-1100]]) in Core-Geth bei Block 19,250,000 ab, dem Aktivierungsblock von [[spiral]], der am 2024-02-05 um 01:37 UTC geschürft wurde ([Blockscout](https://etc.blockscout.com/block/19250000)). Die Änderung kam mit Core-Geth v1.12.17. Im Mordor-Testnet wurde sie bei Block 10,400,000 wirksam.

Die ECIP argumentiert, MESS sei eine Übergangslösung gegen die weit größere Proof-of-Work-Hashrate von Ethereum gewesen, eine Bedrohung, die mit dem Wechsel von Ethereum zu Proof of Stake im Jahr 2022 endete. Sie schätzt, dass ETC inzwischen „rund 85 % des scheinbaren Hashrate-Angebots“ hält, und erklärt, die Kosten einer Beibehaltung von MESS, darunter die Anfälligkeit für Bifurkationsangriffe und zusätzlicher Aufwand beim Zusammenführen von Upstream-Code, „überwiegen nun die Risiken, die es mindern sollte“ ([ECIP-1110](https://ecips.ethereumclassic.org/ECIPs/ecip-1110)).
