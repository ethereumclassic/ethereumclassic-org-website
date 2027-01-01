---
title: Testnet Astor
summary: Una testnet experimental para la prueba de trabajo con Keccak-256, el cambio de minería propuesto en ECIP-1049, con chain ID 212 en Hyperledger Besu desde 2021 hasta que Besu la eliminó en 2023.
translation: machine
---

Astor era una testnet para minar con Keccak-256 (SHA3) en lugar de Ethash, el cambio que propone [[ecip-1049]]. El [artículo del lanzamiento de Mordor](https://ethereumclassic.org/blog/2019-10-04-mordor-testnet-launch) la incluye entre las testnets de ETC de 2019.

> Génesis en 2019, prueba de trabajo SHA3, sin soporte de clientes, testnet experimental

Hyperledger Besu añadió una configuración de Astor el 2021-03-14, con chain ID 212 y ECIP-1049 activa desde el bloque génesis ([PR 2017 de Besu](https://github.com/besu-eth/besu/pull/2017)). Un pull request de Core-Geth para la minería con Keccak llevaba una configuración de Astor con ID de red y chain ID 212, y se cerró sin fusionarse ([PR 369 de Core-Geth](https://github.com/etclabscore/core-geth/pull/369)). Las notas de la llamada de desarrolladores principales del 2022-02-23 describen así el estado del trabajo.

> El soporte para Astor ya está integrado en Besu. Hay un pull request para core-Geth (y se han minado bloques con éxito en Astor), pero hace falta algo de rediseño de la arquitectura para que quede lo bastante limpio como para integrarlo.

Besu eliminó Astor junto con Ropsten, Kiln y Shandong en la 23.1.0, fusionada el 2023-01-02. Su registro de cambios las llama redes obsoletas que ahora necesitan un archivo génesis proporcionado por el usuario ([PR 4869 de Besu](https://github.com/besu-eth/besu/pull/4869)). ECIP-1049 se retiró el 2022-05-20 sin llegar a la mainnet, y el registro ethereum-lists asigna ahora el chain ID 212 a una red sin relación ([eip155-212](https://github.com/ethereum-lists/chains/blob/master/_data/chains/eip155-212.json)).
