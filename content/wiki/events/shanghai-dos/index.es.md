---
title: Los ataques DoS de Shanghái llegan a ETC
summary: Desde el 2016-09-22, transacciones de spam que usaban códigos de operación infravalorados como EXTCODESIZE ralentizaron Ethereum y después ETC, hasta que ETC revisó sus precios en su primer hard fork el 2016-10-25.
caption: El spam con opcodes baratos atasca los nodos de ambas cadenas.
translation: machine
---

El 2016-09-22, [[jeffrey-wilcke]], de la Ethereum Foundation, advirtió a los mineros: «La red está siendo atacada». Las transacciones del ataque llamaban al código de operación EXTCODESIZE unas 50,000 veces por bloque. Costaba poco gas, pero obligaba a los nodos a leer el estado desde el disco, por lo que algunos bloques tardaban mucho en procesarse ([Ethereum Foundation](https://blog.ethereum.org/2016/09/22/ethereum-network-currently-undergoing-dos-attack)). [[christian-seberino]] escribió que los ataques empezaron en torno a la conferencia de desarrolladores de Shanghái y se prolongaron durante semanas, con instrucciones infravaloradas como EXTCODESIZE, EXTCODECOPY, BALANCE, SLOAD, CALL y SUICIDE, y que ETC acabó siendo atacada del mismo modo ([ethereumclassic.org](https://ethereumclassic.org/blog/2016-10-13-denial-of-service)).

[[arvicco]] escribió el 2016-10-17 que en la semana anterior ambas redes habían quedado «apenas utilizables». La sincronización se ralentizaba y se detenía, las transacciones válidas esperaban mucho tiempo para entrar en un bloque y los nodos completos de Parity y Geth se caían. Las correcciones en los clientes «solo podían llegar hasta cierto punto», así que ETC necesitaba un hard fork para revisar el precio de las operaciones, mientras que Ethereum eligió el bloque 2,463,000 para el suyo, [[tangerine-whistle]] ([ethereumclassic.org](https://ethereumclassic.org/blog/2016-10-17-gas-reprice-hard-fork)).

El fork de ETC, [[gas-reprice]], entró en vigor en el bloque 2,500,000, minado el 2016-10-25 a las 04:06 UTC ([Blockscout](https://etc.blockscout.com/block/2500000)). El blog del proyecto informó de que no hubo división de la red ([ethereumclassic.org](https://ethereumclassic.org/blog/2016-10-17-gas-reprice-hard-fork)).
