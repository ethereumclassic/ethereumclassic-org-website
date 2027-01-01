---
title: Testnet Morden Classic
aliases: [Morden, Morden Classic]
summary: La testnet original de prueba de trabajo de Ethereum, de 2015, que siguió funcionando en el lado Classic como Morden Classic y perdió el soporte de la comunidad con la actualización Phoenix de 2020.
translation: machine
---

Morden fue la testnet de prueba de trabajo que se lanzó junto con Ethereum en 2015 y minaba con Ethash. El [artículo del lanzamiento de Mordor](https://ethereumclassic.org/blog/2019-10-04-mordor-testnet-launch) resume su historia.

> Génesis en 2015 con Ethereum, prueba de trabajo Ethash, problemas en 2016 con el nonce inicial `2**20`, la Ethereum Foundation la abandonó en 2017, Morden Classic en 2017

Cuando la Ethereum Foundation la dejó, los clientes de Ethereum Classic la mantuvieron en marcha como Morden Classic, con chain ID 62, ID de red 2 y una moneda llamada Morden Ether (TETC) ([ethereum-lists](https://github.com/ethereum-lists/chains/blob/master/_data/chains/eip155-62.json)). Geth Classic la ejecutaba con `geth --testnet` y Parity Ethereum con `parity --chain morden`. Multi-Geth nunca la admitió ([eth-classic/morden](https://github.com/eth-classic/morden)).

Las actualizaciones de ETC se ejecutaban en Morden antes que en la mainnet. [[atlantis]] se activó en el bloque 4,729,274 en julio de 2019 ([ECIP-1054](https://ecips.ethereumclassic.org/ECIPs/ecip-1054)) y [[agharta]] en el bloque 5,000,381 el 2019-11-13 ([ECIP-1056](https://ecips.ethereumclassic.org/ECIPs/ecip-1056)).

El lanzamiento de la [[mordor]] el 2019-10-04 estaba pensado para sustituirla. Después, [[ecip-1088]], la actualización [[phoenix]], puso fin al soporte.

> La comunidad dejará de dar soporte tanto al cliente Geth Classic como a la testnet Morden, que no recibirán las actualizaciones _Phoenix_.

En octubre de 2021 se publicaron dos bootnodes para quien quiera archivar la cadena. El README cita OpenEthereum v3.2.6, Parity Ethereum v2.7.2 y Classic Geth v6.1.12 como clientes que todavía conocen su última configuración, y señala que el nonce inicial distinto de cero impide que Geth, Multi-Geth y Core-Geth la sincronicen ([eth-classic/morden](https://github.com/eth-classic/morden)).
