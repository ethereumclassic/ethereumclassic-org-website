---
title: Besu entfernt Ethereum Classic
summary: Besu 26.2.0, erschienen am 2026-03-05, entfernte die Unterstützung für Ethereum Classic und Mordor, nachdem 25.12.0 sie am 2025-12-12 zusammen mit Proof of Work als veraltet markiert hatte.
caption: Besu 26.2.0 entfernt die Unterstützung für Classic und Mordor.
translation: machine
---

Die Maintainer von Besu kündigten am 2024-09-24 an, dass der Proof-of-Work-Konsens „zur Verschlankung und Abkündigung vorgesehen“ sei, und empfahlen allen, die ihn behalten wollten, ein Plugin, ohne sich jedoch „zur Erstellung dieser Plug-ins zu verpflichten“ ([LF Decentralized Trust](https://www.lfdecentralizedtrust.org/blog/sunsetting-tessera-and-simplifying-hyperledger-besu)). Am 2025-11-18 legte ein Issue die Entfernung des ETC-Mainnets (Netzwerk-ID 61) und von Mordor (Netzwerk-ID 7) dar, unter der Annahme, dass „keine Nutzer für Ethereum-Classic-Netzwerke auf Besu angewiesen sind“ ([Issue 9460](https://github.com/besu-eth/besu/issues/9460)). Das Release 25.12.0 vom 2025-12-12 kennzeichnete die Unterstützung für Classic und Mordor als veraltet ([25.12.0](https://github.com/besu-eth/besu/releases/tag/25.12.0)).

Die Entfernung wurde am 2026-02-09 mit Pull Request 9671 gemergt ([PR 9671](https://github.com/besu-eth/besu/pull/9671)). Besu 26.2.0 lieferte sie am 2026-03-05 aus und führte unter den inkompatiblen Änderungen auf, dass „die Unterstützung für ETC Classic in Besu entfernt ist. Das umfasst alle ETC-bezogenen Hard Forks einschließlich Mordor und Spiral“ ([26.2.0](https://github.com/besu-eth/besu/releases/tag/26.2.0)). Besu hatte ETC seit 2019 unterstützt ([[besu-adds-etc]]).

Die ETC-Unterstützung für Besu wurde in [[besu-etc-plugin]] fortgeführt, einem Plugin, dessen erstes stabiles Release, 26.6.1-etc, am 2026-07-03 erschien und auf Besu 26.6.1 aufbaut ([besu-etc-plugin](https://github.com/besu-etc/besu-etc-plugin/releases/tag/26.6.1-etc)).
