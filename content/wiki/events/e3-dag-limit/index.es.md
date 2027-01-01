---
title: Los Antminer E3 se caen de ETC al crecer el DAG
summary: Desde el 2020-02-21, cuando ETC llegó a la época 328 de Ethash con un DAG de unos 3.56 GB, el Antminer E3 de 4 GB de Bitmain cayó de unos 180 MH/s a 30 MH/s en ETC hasta que hubo un nuevo firmware el 2020-03-17.
caption: El DAG supera los 4 GB de memoria del Antminer E3.
translation: machine
---

[[2miners]] empezó a recibir avisos de equipos [[antminer-e3|Antminer E3]] lentos en su pool de ETC el viernes 2020-02-21. Las máquinas tienen una potencia declarada de 180 MH/s, pero los usuarios veían 30 MH/s, y «todos los pools de Ethereum Classic (ETC) del mundo informaron de la misma caída del hashrate», mientras la minería de ETH no se vio afectada. ETC estaba en la época 328 y ETH en la 318. El soporte de Bitmain respondió que el «minero E3 es una tarjeta de vídeo de 4G» y que su «capacidad DDR está en el límite superior» ([2Miners](https://2miners.com/blog/antminer-e3-stops-mining-ethereum-classic-just-over-a-month-remaining-for-ethereum/)). Con 30,000 bloques por época, la época 328 se abrió en el bloque 9,840,000, minado el 2020-02-21 a las 22:41 UTC ([Blockscout](https://etc.blockscout.com/block/9840000)). CoinGeek cifró el DAG de ETC en unos 3.56 GB estimados, frente a 3.48 GB en Ethereum ([CoinGeek](https://coingeek.com/memory-limitations-prompt-bitmain-antminer-e3-to-halt-etc-support/)).

[[bitmain]] publicó un nuevo firmware el 2020-03-17, y 2Miners lo probó y comprobó que el E3 podía volver a minar ETC ([2Miners](https://2miners.com/blog/antminer-e3-stops-mining-ethereum-classic-just-over-a-month-remaining-for-ethereum/)). Cointelegraph informó de que un artículo del blog de Bitmain del 2020-03-30 decía que el firmware ampliaba el uso de la memoria DDR y daba al E3 una altura de bloque final aproximada de 11,400,000, lo que lo mantenía en Ether hasta octubre de 2020 más o menos ([Cointelegraph](https://cointelegraph.com/news/bitmains-antminer-e3-to-continue-mining-ether-with-new-update)).

En septiembre de 2020 [[ecip-1099]] propuso duplicar la duración de la época de 30,000 a 60,000 bloques porque «las GPU de 4GB se están quedando obsoletas». Fijó la activación en la mainnet en el bloque 11,700,000 ([ECIP-1099](https://ecips.ethereumclassic.org/ECIPs/ecip-1099)), la actualización [[thanos]].
