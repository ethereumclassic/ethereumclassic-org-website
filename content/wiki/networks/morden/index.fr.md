---
title: Testnet Morden Classic
summary: "Le testnet en preuve de travail d’origine d’Ethereum, datant de 2015, maintenu du côté Classic sous le nom de Morden Classic et sorti de la prise en charge communautaire avec la mise à niveau Phoenix de 2020."
aliases: [Morden, Morden Classic]
translation: machine
---

Morden était le testnet en preuve de travail lancé en même temps qu’Ethereum en 2015, qui était miné avec Ethash. L’[article de lancement de Mordor](https://ethereumclassic.org/blog/2019-10-04-mordor-testnet-launch) résume brièvement son histoire.

> Genesis de 2015 avec Ethereum, preuve de travail Ethash, problèmes en 2016 avec le nonce de départ `2**20`, abandonné par l’Ethereum Foundation en 2017, Morden Classic en 2017

Après son abandon par l’Ethereum Foundation, les clients d’Ethereum Classic l’ont maintenu sous le nom de Morden Classic, avec le chain ID 62, le network ID 2 et une monnaie appelée Morden Ether (TETC) ([ethereum-lists](https://github.com/ethereum-lists/chains/blob/master/_data/chains/eip155-62.json)). Geth Classic le faisait tourner avec `geth --testnet` et Parity Ethereum avec `parity --chain morden`. Multi-Geth ne l’a jamais pris en charge ([eth-classic/morden](https://github.com/eth-classic/morden)).

Les mises à niveau d’ETC passaient sur Morden avant le mainnet. [[atlantis]] s’y est activée au bloc 4,729,274 en juillet 2019 ([ECIP-1054](https://ecips.ethereumclassic.org/ECIPs/ecip-1054)) et [[agharta]] au bloc 5,000,381 le 2019-11-13 ([ECIP-1056](https://ecips.ethereumclassic.org/ECIPs/ecip-1056)).

Le lancement de [[mordor|Mordor]], le 2019-10-04, visait à le remplacer. La proposition [[ecip-1088]], la mise à niveau [[phoenix]], a ensuite mis fin à sa prise en charge.

> Le client Geth Classic et le testnet Morden ne seront plus pris en charge par la communauté et ne recevront pas les mises à niveau _Phoenix_.

En octobre 2021, deux bootnodes ont été publiés pour quiconque souhaite archiver la chaîne. Le README cite OpenEthereum v3.2.6, Parity Ethereum v2.7.2 et Classic Geth v6.1.12 comme les clients qui connaissent encore sa dernière configuration, et précise que le nonce de départ non nul empêche Geth, Multi-Geth et Core-Geth de la synchroniser ([eth-classic/morden](https://github.com/eth-classic/morden)).
