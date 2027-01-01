---
title: Morden-Classic-Testnet
summary: Das ursprüngliche Proof-of-Work-Testnet von Ethereum aus dem Jahr 2015, auf der Classic-Seite als Morden Classic weitergeführt und mit dem Phoenix-Upgrade 2020 aus der Community-Unterstützung genommen.
aliases: [Morden, Morden Classic]
translation: machine
---

Morden war das Proof-of-Work-Testnet, das 2015 zusammen mit Ethereum startete und mit Ethash gemint wurde. Der [Beitrag zum Start von Mordor](https://ethereumclassic.org/blog/2019-10-04-mordor-testnet-launch) hält seine Geschichte in Kürze fest.

> Genesis 2015 mit Ethereum, Ethash-Proof-of-Work, 2016 Probleme mit der Start-Nonce `2**20`, 2017 von der Ethereum Foundation aufgegeben, 2017 Morden Classic

Nachdem die Ethereum Foundation es aufgegeben hatte, führten Ethereum-Classic-Clients es als Morden Classic weiter, mit der Chain-ID 62, der Netzwerk-ID 2 und einer Coin namens Morden Ether (TETC) ([ethereum-lists](https://github.com/ethereum-lists/chains/blob/master/_data/chains/eip155-62.json)). Geth Classic betrieb es mit `geth --testnet` und Parity Ethereum mit `parity --chain morden`. Multi-Geth unterstützte es nie ([eth-classic/morden](https://github.com/eth-classic/morden)).

ETC-Upgrades liefen vor dem Mainnet auf Morden. [[atlantis]] wurde im Juli 2019 bei Block 4,729,274 aktiviert ([ECIP-1054](https://ecips.ethereumclassic.org/ECIPs/ecip-1054)) und [[agharta]] am 2019-11-13 bei Block 5,000,381 ([ECIP-1056](https://ecips.ethereumclassic.org/ECIPs/ecip-1056)).

Der Start von [[mordor]] am 2019-10-04 sollte es ersetzen. [[ecip-1088]], das Upgrade [[phoenix]], beendete dann die Unterstützung.

> Sowohl der Client Geth Classic als auch das Testnet Morden werden von der Community nicht mehr unterstützt und erhalten die _Phoenix_-Upgrades nicht.

Im Oktober 2021 wurden zwei Bootnodes für alle veröffentlicht, die die Chain archivieren wollen. Die README nennt OpenEthereum v3.2.6, Parity Ethereum v2.7.2 und Classic Geth v6.1.12 als Clients, die seine letzte Konfiguration noch kennen, und vermerkt, dass die von null verschiedene Start-Nonce verhindert, dass Geth, Multi-Geth und Core-Geth es synchronisieren ([eth-classic/morden](https://github.com/eth-classic/morden)).
