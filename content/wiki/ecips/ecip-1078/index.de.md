---
title: "Phoenix: EVM- und Protokoll-Upgrades („Aztlán fix“)"
summary: "Abgelehnter Patch für Aztlán von 2020, der EIP-2200 gegen EIP-1283 mit EIP-1706 tauschen und SELFBALANCE ergänzen würde, im Mainnet zusammen mit ECIP-1061 aktiviert."
translation: machine
---

Bob Summerwill ([[bob-summerwill]]) schrieb ECIP-1078 am 2020-01-19, nachdem Wei Tangs Implementierung von [[ecip-1061]] gezeigt hatte, dass der Aztlán-Text nicht dem entsprach, worauf sich der Core-Developer-Call vom 2019-11-27 geeinigt hatte. Am Hard-Fork-Block würde er EIP-2200 deaktivieren, EIP-1283 mit EIP-1706 aktivieren und den Opcode SELFBALANCE aus [[ecip-1080]] ergänzen. Vorgeschlagen waren die Blöcke 976,231 auf Mordor, 2,208,203 auf Kotti und 10,500,839 im Mainnet, derselbe Mainnet-Block wie bei Aztlán.

Ein Core-Developer-Call am 2020-02-05 besprach ihn als wahrscheinlichste Lösung. Nachdem Aktivierungen auf Testnets Inkonsistenzen zwischen den Clients offengelegt hatten, entschied sich der Call vom 2020-02-26 stattdessen für eine neue Hard Fork, und ECIP-1078 wurde zugunsten von Phoenix ([[ecip-1088]]) abgelehnt.
