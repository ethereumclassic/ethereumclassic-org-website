---
title: Cambios a largo plazo del coste de gas de las operaciones intensivas en E/S para mitigar ataques de spam de transacciones
summary: Llevó a ETC el nuevo precio del gas de EIP-150 para los opcodes intensivos en E/S tras los ataques de spam de 2016. Se activó en el bloque 2,500,000, el 2016-10-25, en el fork Gas Reprice.
translation: machine
---

En octubre de 2016, tanto Ethereum como Ethereum Classic sufrieron un spam de transacciones que usaba opcodes con precios demasiado bajos para ralentizar la sincronización de los nodos y el procesamiento de bloques. Ethereum respondió con EIP-150 en el bloque 2,463,000, en [[tangerine-whistle]]. ECIP-1015, escrita por [[cody-burns]] y creada el 2016-10-25, adoptó los mismos cambios de gas para ETC con su propio proceso y en un bloque distinto.

El fork se activó en el bloque 2,500,000, el 2016-10-25. El [anuncio](https://ethereumclassic.org/blog/2016-10-17-gas-reprice-hard-fork) pidió a los operadores de nodos que ejecutaran Classic geth o Parity, porque geth 1.4.18, de la Ethereum Foundation, no gestionaba correctamente la opción `--oppose-dao-fork` en el bloque del fork de ETH. Fue el primer hard fork de ETC tras la división de la DAO. Consulta [[gas-reprice]].
