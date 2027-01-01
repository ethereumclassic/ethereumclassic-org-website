---
summary: El primer hard fork propio de ETC, en el bloque 2,500,000, el 2016-10-25. Adoptó el cambio de precios del gas de EIP-150 para frenar los ataques de spam de 2016 contra los opcodes con mucha E/S.
title: Reajuste del gas
caption: Los opcodes de E/S cuestan más tras el spam de 2016.
translation: machine
---

En octubre de 2016 tanto Ethereum como Ethereum Classic sufrieron spam de transacciones que usaba opcodes con un precio muy inferior al coste que suponían para los nodos. La sincronización se ralentizó y las transacciones válidas esperaban mucho tiempo para entrar en un bloque. Ethereum lo corrigió con Tangerine Whistle en el bloque 2,463,000. Ethereum Classic adoptó los mismos cambios de gas de EIP-150 como [[ecip-1015]], escrita por Cody W Burns, y los activó en su propio bloque 2,500,000 el 2016-10-25.

EIP-150 subió el coste de gas de `EXTCODESIZE`, `EXTCODECOPY`, `BALANCE`, `SLOAD`, `CALL` y `SELFDESTRUCT`, y limitó el gas que una llamada puede traspasar a 63/64 del que queda. La ECIP abarcaba además el trabajo de coordinación para que las versiones de Classic Geth y Parity llegaran a pools, exchanges y billeteras.

El fork se completó sin división de la red. Fue la primera actualización del protocolo en Ethereum Classic después del [[dao-fork]].

El anuncio: [Gas Reprice Hard Fork on ETC block 2,500,000 (October 25)](/blog/2016-10-17-gas-reprice-hard-fork/).
