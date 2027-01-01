---
summary: "La actualización de ETC del 2020-01-12, en el bloque 9,573,000, que añadió los opcodes CREATE2, EXTCODEHASH y de desplazamiento de bits de Constantinople, sin el cambio EIP-1283 de SSTORE."
caption: Los cambios de Constantinople, CREATE2 incluido.
translation: machine
---

Agharta llevó a Ethereum Classic los opcodes de la EVM de la actualización Constantinople de Ethereum. Se activó en el bloque 9,573,000 el 2020-01-12, tal como especifica [[ecip-1056]], de meowsbits y Wei Tang.

Habilitó tres EIP. EIP-145 añade instrucciones de desplazamiento de bits, EIP-1014 añade el opcode `CREATE2` y EIP-1052 añade `EXTCODEHASH`. También incorporó el cambio Petersburg de Ethereum, que descartó la medición neta de gas de `SSTORE` de EIP-1283 tras detectarse un problema de reentrada.

Las testnets fueron primero. [[morden|Morden Classic]] cambió en el bloque 5,000,381 el 2019-11-13, Mordor en el 301,243 el 2019-11-20 y Kotti en el 1,705,549 el 2019-12-11.

El anuncio: [Agharta Hard Fork Upgrade](/blog/2020-01-11-agharta-hard-fork-upgrade/).
