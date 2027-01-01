---
title: Besu abandonne Ethereum Classic
summary: Besu 26.2.0, publié le 2026-03-05, a supprimé la prise en charge d’Ethereum Classic et de Mordor, après que la version 25.12.0 l’eut déclarée obsolète en même temps que la preuve de travail le 2025-12-12.
caption: Besu 26.2.0 retire la prise en charge de Classic et de Mordor.
translation: machine
---

Les mainteneurs de Besu ont annoncé le 2024-09-24 que le consensus par preuve de travail était « visé par une rationalisation et une dépréciation » et ont recommandé un plugin à quiconque souhaitait le conserver, sans pour autant « s’engager à créer ces plug-ins » ([LF Decentralized Trust](https://www.lfdecentralizedtrust.org/blog/sunsetting-tessera-and-simplifying-hyperledger-besu)). Le 2025-11-18, une issue a exposé le retrait du mainnet ETC (identifiant réseau 61) et de Mordor (identifiant réseau 7), en partant du principe qu’« aucun utilisateur ne s’appuie sur Besu pour les réseaux Ethereum Classic » ([issue 9460](https://github.com/besu-eth/besu/issues/9460)). La version 25.12.0 du 2025-12-12 a marqué la prise en charge de Classic et de Mordor comme obsolète ([25.12.0](https://github.com/besu-eth/besu/releases/tag/25.12.0)).

Le retrait a été fusionné le 2026-02-09 dans la pull request 9671 ([PR 9671](https://github.com/besu-eth/besu/pull/9671)). Besu 26.2.0 l’a livré le 2026-03-05, en indiquant parmi les changements incompatibles que « la prise en charge d’ETC Classic dans Besu est supprimée. Cela inclut tous les hard forks liés à ETC, dont Mordor et Spiral » ([26.2.0](https://github.com/besu-eth/besu/releases/tag/26.2.0)). Besu prenait en charge ETC depuis 2019 ([[besu-adds-etc]]).

La prise en charge d’ETC pour Besu s’est poursuivie avec [[besu-etc-plugin]], un plugin dont la première version stable, 26.6.1-etc, est sortie le 2026-07-03, construite sur Besu 26.6.1 ([besu-etc-plugin](https://github.com/besu-etc/besu-etc-plugin/releases/tag/26.6.1-etc)).
