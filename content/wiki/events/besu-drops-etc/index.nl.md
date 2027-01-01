---
title: Besu stopt met Ethereum Classic
summary: Besu 26.2.0, uitgebracht op 2026-03-05, verwijderde de ondersteuning voor Ethereum Classic en Mordor, nadat 25.12.0 die op 2025-12-12 samen met Proof of Work als verouderd had gemarkeerd.
caption: Besu 26.2.0 verwijdert de ondersteuning voor Classic en Mordor.
translation: machine
---

De maintainers van Besu kondigden op 2024-09-24 aan dat de Proof of Work-consensus "op de lijst stond om te worden gestroomlijnd en uitgefaseerd" en raadden een plugin aan voor wie die wilde behouden, terwijl ze zich "niet vastlegden op het maken van deze plug-ins" ([LF Decentralized Trust](https://www.lfdecentralizedtrust.org/blog/sunsetting-tessera-and-simplifying-hyperledger-besu)). Op 2025-11-18 beschreef een issue de verwijdering van ETC-mainnet (netwerk-ID 61) en Mordor (netwerk-ID 7), vanuit de aanname dat "geen gebruikers op Besu vertrouwen voor Ethereum Classic-netwerken" ([issue 9460](https://github.com/besu-eth/besu/issues/9460)). Release 25.12.0 van 2025-12-12 markeerde de ondersteuning voor Classic en Mordor als verouderd ([25.12.0](https://github.com/besu-eth/besu/releases/tag/25.12.0)).

De verwijdering werd op 2026-02-09 gemerged in pull request 9671 ([PR 9671](https://github.com/besu-eth/besu/pull/9671)). Besu 26.2.0 bracht die op 2026-03-05 uit en vermeldde onder de breaking changes dat "de ondersteuning voor ETC Classic in Besu is verwijderd. Dit omvat alle ETC-gerelateerde hard forks, waaronder Mordor en Spiral" ([26.2.0](https://github.com/besu-eth/besu/releases/tag/26.2.0)). Besu had ETC sinds 2019 ondersteund ([[besu-adds-etc]]).

De ETC-ondersteuning voor Besu ging verder in [[besu-etc-plugin]], een plugin waarvan de eerste stabiele release, 26.6.1-etc, op 2026-07-03 uitkwam, gebouwd op Besu 26.6.1 ([besu-etc-plugin](https://github.com/besu-etc/besu-etc-plugin/releases/tag/26.6.1-etc)).
