---
title: Carbonvote fija el hard fork como opción predeterminada
summary: Una votación por monedas en Carbonvote, contada en el bloque 1,894,000 el 2016-07-16, sumó unos 3.96 millones de ETH a favor del hard fork de la DAO y 0.58 millones en contra, y Geth hizo del fork su opción predeterminada.
caption: Una votación por monedas activa el fork de la DAO por defecto.
translation: machine
---

El 2016-07-15 [[jeffrey-wilcke]] escribió en el blog de la [[ethereum-foundation]] que «la herramienta comunitaria carbonvote se usará para fijar la opción de fork predeterminada en Geth», con los votos contados en el bloque 1894000 ([Ethereum Foundation](https://blog.ethereum.org/2016/07/15/to-fork-or-not-to-fork/)). El fork seguiría la especificación de Christoph Jentzsch del 2016-07-14, que traslada el ether de The DAO y de sus DAO hijas a un contrato de retirada en el bloque 1920000 ([Slock.it](https://blog.slock.it/hard-fork-specification-24b889e70703)). Los titulares votaban enviando una transacción de 0 ETH a una dirección de SÍ o de NO, y contaba todo el ether de la dirección emisora ([Carbonvote](http://www.carbonvote.com/)).

El bloque 1894000 se minó a las 06:20 UTC del 2016-07-16 ([Blockscout](https://etc.blockscout.com/block/1894000)). Carbonvote mostraba 3,964,371 ETH por el SÍ y 577,899 ETH por el NO ([Carbonvote](http://www.carbonvote.com/)). Wikipedia cifra la participación en el 5.5% del suministro de 82,054,716 ETH, con un 87% a favor y una cuarta parte del voto afirmativo procedente de una sola dirección ([Wikipedia](https://en.wikipedia.org/wiki/Ethereum_Classic)). Geth 1.4.10, publicada a las 16:31 UTC de ese día, pasaba a «apoyar por defecto el fork según el voto mayoritario» cuando no se había elegido ninguna opción ([GitHub](https://github.com/ethereum/go-ethereum/releases/tag/v1.4.10)). Parity 1.2.2 siguió a las 17:03 UTC con el hard fork «activado por defecto» ([GitHub](https://github.com/openethereum/parity-ethereum/releases/tag/v1.2.2)).

El artículo fundacional del proyecto ETC la calificó de votación «diligentemente oculta y a favor del fork» e interpretó el resultado como un 19% de titulares en contra ([ethereumclassic.org](https://ethereumclassic.org/blog/2016-07-15-start-ethereum-classic-project/)). El fork se ejecutó cuatro días después como el [[dao-fork]].
