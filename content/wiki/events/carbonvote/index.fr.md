---
title: Carbonvote fixe le choix par défaut pour le hard fork
summary: Un vote par pièces Carbonvote, dépouillé au bloc 1,894,000 le 2016-07-16, a compté environ 3.96 millions d’ETH pour le hard fork de The DAO et 0.58 million contre, et Geth a fait du fork son option par défaut.
aliases: [Carbonvote]
caption: Un vote par pièces active par défaut le DAO Fork.
translation: machine
---

Le 2016-07-15, [[jeffrey-wilcke]] a écrit sur le blog de l’[[ethereum-foundation]] que « l’outil communautaire carbonvote servirait à définir l’option de fork par défaut de Geth », les votes étant dépouillés au bloc 1894000 ([Ethereum Foundation](https://blog.ethereum.org/2016/07/15/to-fork-or-not-to-fork/)). Le fork suivrait la spécification de Christoph Jentzsch du 2016-07-14, qui déplace au bloc 1920000 l’ether de The DAO et de ses DAO filles vers un contrat de retrait ([Slock.it](https://blog.slock.it/hard-fork-specification-24b889e70703)). Les détenteurs votaient en envoyant une transaction de 0 ETH à une adresse YES ou NO, et tout l’ether de l’adresse émettrice était comptabilisé ([Carbonvote](http://www.carbonvote.com/)).

Le bloc 1894000 a été miné le 2016-07-16 à 06:20 UTC ([Blockscout](https://etc.blockscout.com/block/1894000)). Carbonvote affichait 3,964,371 ETH pour YES et 577,899 ETH pour NO ([Carbonvote](http://www.carbonvote.com/)). Wikipédia évalue la participation à 5.5 % de l’offre de 82,054,716 ETH, avec 87 % d’avis favorables et un quart des voix favorables provenant d’une seule adresse ([Wikipédia](https://en.wikipedia.org/wiki/Ethereum_Classic)). Geth 1.4.10, publié à 16:31 UTC ce jour-là, « soutiendrait par défaut le fork conformément au vote majoritaire » lorsqu’aucun choix n’avait été défini ([GitHub](https://github.com/ethereum/go-ethereum/releases/tag/v1.4.10)). Parity 1.2.2 a suivi à 17:03 UTC avec le hard fork « activé par défaut » ([GitHub](https://github.com/openethereum/parity-ethereum/releases/tag/v1.2.2)).

L’article fondateur du projet ETC a qualifié ce vote de « soigneusement dissimulé et favorable au fork » et a interprété le résultat comme une opposition de 19 % des détenteurs ([ethereumclassic.org](https://ethereumclassic.org/blog/2016-07-15-start-ethereum-classic-project/)). Le fork a eu lieu quatre jours plus tard sous le nom de [[dao-fork|DAO Fork]].
