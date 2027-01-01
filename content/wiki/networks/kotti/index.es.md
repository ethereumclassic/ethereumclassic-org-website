---
title: Testnet Kotti
summary: Una testnet de Ethereum Classic con prueba de autoridad Clique, ya fuera de servicio, lanzada en 2018 y eliminada de Core-Geth en julio de 2023.
translation: machine
---

Kotti se lanzó en diciembre de 2018 como parte de la iniciativa de la testnet Görli ([eth-classic/kotti](https://github.com/eth-classic/kotti)). Usaba la prueba de autoridad Clique y se describió como la primera red PoA multicliente con soporte para la EVM ([artículo del lanzamiento de Mordor](https://ethereumclassic.org/blog/2019-10-04-mordor-testnet-launch)). Su moneda era Kotti Ether (KOT).

Los hard forks de ETC se activaban en Kotti antes que en la mainnet, al igual que en la [[mordor]]. Core-Geth v1.12.4 fijó Mystique en el bloque 5,578,000 de Kotti en enero de 2022 ([notas de la versión](https://github.com/etclabscore/core-geth/releases/tag/v1.12.4)).

Core-Geth v1.12.13 eliminó el soporte de Kotti el 2023-07-07 ([versión](https://github.com/etclabscore/core-geth/releases/tag/v1.12.13), [PR 552](https://github.com/etclabscore/core-geth/pull/552)). Las notas de la versión remiten a la v1.12.12, o a la v1.12.13 con un génesis de Kotti importado, a quien todavía la esté sincronizando. El registro de cadenas ethereum-lists marca la cadena 6 como obsoleta y sin endpoints RPC.
