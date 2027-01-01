---
title: The DAO es vaciada
caption: Un fallo de reentrada saca de The DAO unos 3.6 millones de ETH (y ETC).
summary: Un fallo de reentrada permite a un atacante mover unos 3.6 millones de ETH de The DAO a una DAO hija.
aliases: [El hackeo de la DAO]
location: En línea
translation: machine
---

El 2016-06-17, a partir del bloque 1718497, un atacante llamó a la función de división de The DAO de forma recursiva desde dentro de sí misma y recogió ether muchas veces en cada transacción. Unos 3.6 millones de ETH, aproximadamente un tercio del ether de The DAO, pasaron a una DAO hija en `0x304a554a310c7e546dfe434669c62820b7d83490` ([Wikipedia](https://en.wikipedia.org/wiki/The_DAO)).

Las reglas de la DAO hija bloqueaban los fondos durante unos 27 días. El artículo de la Ethereum Foundation de ese mismo día propuso un soft fork para bloquear las retiradas, «SIN NINGÚN ROLLBACK» ([Ethereum Foundation](https://blog.ethereum.org/2016/06/17/critical-update-re-dao-vulnerability)). Un fallo de denegación de servicio hundió el soft fork, y la Foundation publicó en su lugar un hard fork, el [[dao-fork]] en el bloque 1,920,000 el 2016-07-20. La cadena que no lo adoptó continuó como Ethereum Classic.
