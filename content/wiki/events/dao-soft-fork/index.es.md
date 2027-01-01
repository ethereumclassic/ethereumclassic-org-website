---
title: Se propone y se descarta el soft fork de la DAO
summary: El 2016-06-24 Geth 1.4.8 y Parity 1.2.0 permitieron a los mineros votar un soft fork que congelaba los fondos de la DAO, y tras salir a la luz un fallo de denegación de servicio el 2016-06-28, la votación fracasó en el bloque 1,800,000.
caption: Los mineros votan congelar los fondos de la DAO y luego lo descartan por un fallo de DoS.
translation: machine
---

El 2016-06-24 Péter Szilágyi anunció Geth 1.4.8, con el nombre en clave «DAO Wars», y dijo que Parity 1.2.0 incluía un mecanismo similar. Los mineros que arrancaban Geth con `--dao-soft-fork` bajaban los límites de gas de los bloques «hacia Pi millones», y los demás los mantenían en 4.7 millones. Si el bloque decisivo 1800000 tenía un límite de gas de 4M o menos, los clientes actualizados bloquearían las transacciones de las DAO que liberasen fondos, para todas las DAO, dejando unas pocas cuentas en lista blanca para devolverlos ([Ethereum Foundation](https://blog.ethereum.org/2016/06/24/dao-wars-youre-voice-soft-fork-dilemma)). Coinfox citó a un usuario de Reddit que dijo «No parece posible que esto se haya probado como es debido» ([Coinfox](https://www.coinfox.info/news/5791-ethereum-launches-voting-on-the-dao-soft-fork-fix)).

El 2016-06-28 Tjaden Hess, River Keefer y Emin Gün Sirer mostraron un vector de denegación de servicio. Con el fork, las transacciones que tocaran una DAO «fallarán en su ejecución, pero no se cobrará gas» ([Hacking, Distributed](https://hackingdistributed.com/2016/06/28/ethereum-soft-fork-dos-vector/)). El mismo día, una alerta de seguridad de Felix Lange pidió a los mineros que usaran geth 1.4.7, o 1.4.8 sin la opción ([Ethereum Foundation](https://blog.ethereum.org/2016/06/28/security-alert-dos-vulnerability-in-the-soft-fork)). El bloque 1,800,000, minado el 2016-06-30 a las 16:38 UTC, tiene un límite de gas de 4,712,388, así que el fork no se activó ([Blockscout](https://etc.blockscout.com/block/1800000)).

La cronología de ethereumclassic.org dice que los mineros «deciden rápidamente NO usarlo», lo que dejaba «un polémico hard fork» como única opción ([ethereumclassic.org](https://ethereumclassic.org/knowledge/history/)). Esa opción fue el [[dao-fork]].
