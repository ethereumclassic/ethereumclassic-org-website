---
title: Hyperledger Besu añade ETC
summary: Entre el 2019-11-08 y el 2019-11-15 Hyperledger Besu integró cuatro pull requests de ChainSafe para Ethereum Classic, publicadas en Besu 1.3.5 el 2019-11-20.
caption: El cliente en Java integra la compatibilidad con ETC de ChainSafe.
translation: machine
---

El 2019-09-10 [[bob-summerwill]] anunció que la [[etc-cooperative]] estaba «financiando a ChainSafe para implementar la compatibilidad con Ethereum Classic en el código de Hyperledger Besu» ([Bob Summerwill](https://medium.com/@bobsummerwill/etc-support-in-hyperledger-besu-d70551830a24)). El código procedía de Edward Mack, en ramas de [[chainsafe]]. La PR 176, integrada el 2019-11-08, añadió la «lectura de configuración para la red classic y la testnet kotti» y un validador de pares para el bloque del fork de la DAO ([PR 176](https://github.com/besu-eth/besu/pull/176)). Siguieron los forks de ETC. [[die-hard|DieHard]] (ECIP-1010 y ECIP-1015) se integró el 2019-11-12 ([PR 177](https://github.com/besu-eth/besu/pull/177)), [[gotham]] con la política monetaria de ECIP-1017 el 2019-11-13 ([PR 178](https://github.com/besu-eth/besu/pull/178)) y [[atlantis]] el 2019-11-15 ([PR 179](https://github.com/besu-eth/besu/pull/179)).

Besu 1.3.5, publicada el 2019-11-20, incluía las cuatro con un «gracias a edwardmack» ([versión](https://github.com/besu-eth/besu/releases/tag/1.3.5)). [[donald-mcintyre]] escribió más tarde que «la ETC Cooperative financió la integración de la compatibilidad con ETC en el software principal de Hyperledger Besu, por lo que no es una versión derivada de la principal como lo es Core Geth» ([ethereumclassic.org](https://ethereumclassic.org/blog/2023-01-10-hyperledger-besu-explained)).
