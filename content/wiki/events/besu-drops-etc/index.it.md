---
title: Besu abbandona Ethereum Classic
summary: Besu 26.2.0, pubblicato il 2026-03-05, ha rimosso il supporto a Ethereum Classic e Mordor, dopo che la versione 25.12.0 lo aveva deprecato insieme alla Proof of Work il 2025-12-12.
caption: Besu 26.2.0 rimuove il supporto a Classic e Mordor.
translation: machine
---

Il 2024-09-24 i maintainer di Besu hanno annunciato che il consenso Proof of Work era “destinato a essere semplificato e deprecato” e hanno consigliato un plugin a chi volesse mantenerlo, pur “senza impegnarsi a creare questi plugin” ([LF Decentralized Trust](https://www.lfdecentralizedtrust.org/blog/sunsetting-tessera-and-simplifying-hyperledger-besu)). Il 2025-11-18 una issue ha illustrato la rimozione della mainnet di ETC (network ID 61) e di Mordor (network ID 7), partendo dal presupposto che “nessun utente si affidi a Besu per le reti di Ethereum Classic” ([issue 9460](https://github.com/besu-eth/besu/issues/9460)). La versione 25.12.0 del 2025-12-12 ha indicato come deprecato il supporto a Classic e Mordor ([25.12.0](https://github.com/besu-eth/besu/releases/tag/25.12.0)).

La rimozione è stata integrata il 2026-02-09 con la pull request 9671 ([PR 9671](https://github.com/besu-eth/besu/pull/9671)). Besu 26.2.0 l'ha distribuita il 2026-03-05, indicando tra le modifiche non retrocompatibili che “il supporto a ETC Classic in Besu è stato rimosso. Ciò include tutti gli hard fork legati a ETC, compresi Mordor e Spiral” ([26.2.0](https://github.com/besu-eth/besu/releases/tag/26.2.0)). Besu supportava ETC dal 2019 ([[besu-adds-etc]]).

Il supporto di ETC per Besu è continuato in [[besu-etc-plugin]], un plugin la cui prima versione stabile, 26.6.1-etc, è uscita il 2026-07-03, basata su Besu 26.6.1 ([besu-etc-plugin](https://github.com/besu-etc/besu-etc-plugin/releases/tag/26.6.1-etc)).
