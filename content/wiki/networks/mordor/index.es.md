---
title: Testnet Mordor
summary: La principal testnet de Ethereum Classic, una cadena de prueba de trabajo Etchash con chain ID 63, lanzada en octubre de 2019 para sustituir a Morden, Kensington y Nazgul.
translation: machine
---

Mordor se anunció el 2019-10-04 como una testnet de prueba de trabajo Ethash de lanzamiento justo, compatible con todos los clientes de ETC y pensada para sustituir a las testnets [[morden|Morden]], [[kensington|Kensington]] y [[nazgul|Nazgul]] ([artículo del lanzamiento](https://ethereumclassic.org/blog/2019-10-04-mordor-testnet-launch)). Su bloque génesis está fechado el 2019-10-03 a las 22:31 UTC ([bloque 0](https://etc-mordor.blockscout.com/block/0)). Al igual que la mainnet, ahora mina con Etchash, y las actualizaciones de ETC se activan en Mordor antes de llegar a la [[mainnet]].

La moneda es Mordor Ether (METC), que reparten faucets mantenidos por voluntarios o que se mina en local con `geth --mordor --mine` en Core-Geth ([guía de la testnet](https://ethereumclassic.org/blog/2023-06-13-using-the-etc-testnet-mordor)). La ETC Cooperative mantiene el endpoint público `https://rpc.mordor.etccooperative.org`, y [[0xrpc]], [[etc-network-info]], [[thirdweb]] y [[blockscout-api-rpc|Blockscout]] ofrecen otros sin clave. [[tatum]], [[swiftnodes]], [[getblock]] y [[routemesh]] dan servicio a Mordor con una clave gratuita o un límite de peticiones estricto. Blockscout mantiene un [explorador](https://etc-mordor.blockscout.com). Los faucets que figuran en ethereum-lists son [HebeSwap](https://easy.hebeswap.com/#/faucet) y [faucet.mordortest.net](https://faucet.mordortest.net). La configuración está en [github.com/mordortestnet](https://github.com/mordortestnet).

La [[kotti]], de prueba de autoridad y ya fuera de servicio, funcionó junto a Mordor hasta que Core-Geth la eliminó en julio de 2023.
