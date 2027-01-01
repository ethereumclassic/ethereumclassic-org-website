---
title: Besu abandona Ethereum Classic
summary: Besu 26.2.0, publicada el 2026-03-05, eliminó la compatibilidad con Ethereum Classic y Mordor, después de que 25.12.0 la marcara como obsoleta junto con la prueba de trabajo el 2025-12-12.
caption: Besu 26.2.0 elimina la compatibilidad con Classic y Mordor.
translation: machine
---

Los mantenedores de Besu anunciaron el 2024-09-24 que el consenso de prueba de trabajo estaba «previsto para su simplificación y retirada» y recomendaron un plugin a quien quisiera conservarlo, sin «comprometerse a crear estos plugins» ([LF Decentralized Trust](https://www.lfdecentralizedtrust.org/blog/sunsetting-tessera-and-simplifying-hyperledger-besu)). El 2025-11-18 una issue planteó eliminar la mainnet de ETC (ID de red 61) y Mordor (ID de red 7), suponiendo que «ningún usuario depende de Besu para las redes de Ethereum Classic» ([issue 9460](https://github.com/besu-eth/besu/issues/9460)). La versión 25.12.0 del 2025-12-12 marcó la compatibilidad con Classic y Mordor como obsoleta ([25.12.0](https://github.com/besu-eth/besu/releases/tag/25.12.0)).

La eliminación se integró el 2026-02-09 en la pull request 9671 ([PR 9671](https://github.com/besu-eth/besu/pull/9671)). Besu 26.2.0 la incluyó el 2026-03-05, indicando entre los cambios incompatibles que «se elimina la compatibilidad con ETC Classic en Besu. Esto incluye todos los hard forks relacionados con ETC, incluidos Mordor y Spiral» ([26.2.0](https://github.com/besu-eth/besu/releases/tag/26.2.0)). Besu ofrecía compatibilidad con ETC desde 2019 ([[besu-adds-etc]]).

La compatibilidad de Besu con ETC continuó en [[besu-etc-plugin]], un plugin cuya primera versión estable, 26.6.1-etc, salió el 2026-07-03, construida sobre Besu 26.6.1 ([besu-etc-plugin](https://github.com/besu-etc/besu-etc-plugin/releases/tag/26.6.1-etc)).
