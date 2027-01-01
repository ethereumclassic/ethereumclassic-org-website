---
title: Testnet Mordor
summary: "Le principal testnet d’Ethereum Classic, une chaîne Etchash en preuve de travail avec le chain ID 63, lancée en octobre 2019 pour remplacer Morden, Kensington et Nazgul."
translation: machine
---

Mordor a été annoncé le 2019-10-04 comme un testnet en preuve de travail Ethash à lancement équitable, pris en charge par tous les clients d’ETC et destiné à remplacer les testnets [[morden|Morden]], [[kensington|Kensington]] et [[nazgul|Nazgul]] ([article de lancement](https://ethereumclassic.org/blog/2019-10-04-mordor-testnet-launch)). Son bloc de genèse est daté du 2019-10-03 à 22:31 UTC ([bloc 0](https://etc-mordor.blockscout.com/block/0)). Comme le mainnet, il se mine désormais avec Etchash, et les mises à niveau d’ETC s’activent sur Mordor avant d’atteindre le [[mainnet]].

La monnaie est le Mordor Ether (METC), distribué par des faucets tenus par des bénévoles ou miné en local avec `geth --mordor --mine` dans Core-Geth ([guide du testnet](https://ethereumclassic.org/blog/2023-06-13-using-the-etc-testnet-mordor)). L’ETC Cooperative exploite le point d’accès public `https://rpc.mordor.etccooperative.org`, et [[0xrpc]], [[etc-network-info]], [[thirdweb]] et [[blockscout-api-rpc|Blockscout]] en proposent sans clé. [[tatum]], [[swiftnodes]], [[getblock]] et [[routemesh]] desservent Mordor moyennant une clé gratuite ou avec une limite de débit stricte. Blockscout propose un [explorateur](https://etc-mordor.blockscout.com). Les faucets référencés dans ethereum-lists sont [HebeSwap](https://easy.hebeswap.com/#/faucet) et [faucet.mordortest.net](https://faucet.mordortest.net). La configuration se trouve sur [github.com/mordortestnet](https://github.com/mordortestnet).

Le testnet en preuve d’autorité [[kotti|Kotti]], aujourd’hui retiré, a fonctionné en parallèle de Mordor jusqu’à son abandon par Core-Geth en juillet 2023.
