---
title: Geth en Parity brengen builds voor ETC uit
summary: Op 2016-07-27 bracht de ethereumproject-fork van go-ethereum Ethereum Classic 1.4.10 uit met de DAO-code verwijderd, en op 2016-07-31 verhielp Parity 1.2.3 problemen met de netwerkstabiliteit op beide ketens.
caption: Geth 1.4.10 voor ETC komt uit, en Parity 1.2.3 volgt.
translation: machine
---

Op 2016-07-27 om 19:41 UTC publiceerde de ethereumproject-fork van go-ethereum Ethereum Classic 1.4.10, tag `6aaf5f3`, een "Geth 1.4.10-build die uitsluitend voor het Ethereum Classic-netwerk is". Daarin was "alle DAO-code verwijderd" en er waren geen extra flags nodig. De build bleef van de forkketen weg door de eerste afwijkende hash aan de BadHash-map toe te voegen, en vier vrijwilligers draaiden de bootnodes. Een Classic Mist-wallet zou volgen ([GitHub](https://github.com/ethereumproject/go-ethereum/releases/tag/6aaf5f3)).

Ethcore ([[parity-technologies]]) had de [[dao-fork]] in Parity 1.2.2 op 2016-07-16 standaard ingeschakeld uitgebracht ([changelog van Parity](https://github.com/openethereum/openethereum/blob/v2.0.0/docs/CHANGELOG-1.2.md)). CoinDesk meldde op 2016-07-24 dat Gavin Wood op Twitter had gezegd dat Ethcore werkte aan een versie van Parity die Ethereum Classic zou ondersteunen ([CoinDesk](http://www.coindesk.com/ethereum-hard-fork-creates-competing-currencies-support-ethereum-classic-rises/)). Parity 1.2.3 volgde op 2016-07-31 als patchrelease die "problemen met de netwerkstabiliteit voor zowel de Ethereum HF- als de Ethereum classic-keten aanpakt" en de tracing-API wijzigde ([changelog van Parity](https://github.com/openethereum/openethereum/blob/v2.0.0/docs/CHANGELOG-1.2.md), [GitHub](https://github.com/openethereum/openethereum/releases/tag/v1.2.3)).
