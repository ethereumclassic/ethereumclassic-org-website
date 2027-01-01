---
title: Astor-Testnet
summary: Ein experimentelles Testnet für Keccak-256-Proof-of-Work, die in ECIP-1049 vorgeschlagene Mining-Änderung, mit der Chain-ID 212 in Hyperledger Besu ab 2021, bis Besu es 2023 entfernte.
translation: machine
---

Astor war ein Testnet für das Mining mit Keccak-256 (SHA3) anstelle von Ethash, die Änderung, die [[ecip-1049]] vorschlägt. Der [Beitrag zum Start von Mordor](https://ethereumclassic.org/blog/2019-10-04-mordor-testnet-launch) führt es unter den ETC-Testnets von 2019 auf.

> Genesis 2019, SHA3-Proof-of-Work, keine Client-Unterstützung, experimentelles Testnet

Hyperledger Besu ergänzte am 2021-03-14 eine Astor-Konfiguration mit der Chain-ID 212 und ECIP-1049, aktiv ab dem Genesis-Block ([Besu PR 2017](https://github.com/besu-eth/besu/pull/2017)). Ein Pull-Request von Core-Geth für Keccak-Mining enthielt eine Astor-Konfiguration mit Netzwerk-ID und Chain-ID 212 und wurde ohne Merge geschlossen ([Core-Geth PR 369](https://github.com/etclabscore/core-geth/pull/369)). Laut den Notizen des Core-Developer-Calls vom 2022-02-23 stand die Arbeit so.

> Die Unterstützung für Astor ist bereits in Besu integriert. Es gibt einen Pull-Request für Core-Geth (und auf Astor wurden erfolgreich Blöcke gemint), aber es braucht noch etwas Umbau der Architektur, damit er sauber genug zum Integrieren ist.

Besu entfernte Astor zusammen mit Ropsten, Kiln und Shandong in 23.1.0, gemergt am 2023-01-02. Das Changelog nennt sie abgekündigte Netzwerke, für die Nutzer nun selbst eine Genesis-Datei bereitstellen müssen ([Besu PR 4869](https://github.com/besu-eth/besu/pull/4869)). ECIP-1049 wurde am 2022-05-20 zurückgezogen, ohne das Mainnet zu erreichen, und die Registry ethereum-lists weist die Chain-ID 212 nun einem anderen, unabhängigen Netzwerk zu ([eip155-212](https://github.com/ethereum-lists/chains/blob/master/_data/chains/eip155-212.json)).
