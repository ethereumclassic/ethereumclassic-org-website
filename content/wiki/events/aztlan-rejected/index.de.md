---
title: Das Aztlán-Upgrade wird aufgegeben
summary: Am 2020-02-26 einigten sich die Core-Entwickler in einem Call darauf, Aztlán, den zugehörigen Phoenix-Fix und einen Testnet-Patch zu verwerfen, nachdem Probleme mit EIP-2200 beide Testnets beschädigt hatten, und Phoenix von Grund auf neu zu schreiben.
caption: EIP-2200-Fehler versenken Aztlán, Phoenix beginnt von vorn.
translation: machine
---

Aztlán ([[ecip-1061]]) brachte EIP-2200 ohne EIP-1884 zu ETC und ging in den Testnets [[mordor|Mordor]] und [[kotti|Kotti]] live. Dann häuften sich die Korrekturen. Am 2020-02-20 schilderte [[meowsbits]] die Abfolge der Ereignisse. [[ecip-1078]] ersetzte EIP-2200 durch EIP-1283 und EIP-1706, Greg hielt EIP-2200 in go-ethereum, Multi-Geth und Parity für falsch implementiert, die Clients wurden gepatcht, und der Fix „würde Kotti und Mordor kaputtmachen“, weshalb [[ecip-1086]] eine Ausnahme für die Testnets vorschlug ([meowsbits](https://gist.github.com/meowsbits/ddf54e7cb225e7f89b3ed0b7d92b8a37)).

> So weiß nun eigentlich niemand mehr sicher, was EIP2200 überhaupt tun sollte

Am 2020-02-21 eröffnete [[talha-cross]] einen Pull Request, um alle drei „aufgrund von Sicherheits- und Stabilitätsbedenken zu verwerfen und damit fortzufahren, einen Phoenix-Vorschlag von Grund auf neu zu schreiben“ ([GitHub](https://github.com/ethereumclassic/ECIPs/pull/297)). Der Call fand am 2020-02-26 um 13:00 UTC auf Discord statt ([ethereumclassic.org](https://ethereumclassic.org/blog/2020-02-26-core-devs-call-phoenix-upgrade-from-scratch/)). Das Protokoll verzeichnet „allgemeine Einigkeit darüber, aztlan (1061), phoenix fix (1078) und testnet fix (1086) abzulehnen“, groben Konsens, [[ecip-1088]] in den Last Call zu überführen, und dass die Testnets „zur agharta-Chain zurückkehren“ ([GitHub](https://github.com/ethereumclassic/ECIPs/issues/298)). [[yaz-khoury]] mergte die Ablehnung um 15:16 UTC ([GitHub](https://github.com/ethereumclassic/ECIPs/pull/297)). Die neue [[phoenix]]-Fork wurde später für Mainnet-Block 10,500,839 angesetzt ([GitHub](https://github.com/ethereumclassic/ECIPs/issues/298)).
