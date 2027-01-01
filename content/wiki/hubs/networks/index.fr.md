---
title: Réseaux
summary: Le mainnet d’Ethereum Classic, le testnet Mordor et les testnets qui les ont précédés, avec leurs chain ID, et comment faire tourner votre propre réseau privé pour le développement.
sections:
  - title: Réseaux en service
  - title: Testnets retirés
translation: machine
---

Ethereum Classic compte un mainnet, de chain ID 61, et un testnet public, [[mordor]], de chain ID 63. Mordor se mine avec Etchash comme le mainnet et reçoit chaque mise à niveau avant lui, c’est donc l’endroit où essayer un contrat en public avant sa mise en service. Sa monnaie n’a aucune valeur et s’obtient auprès de faucets, ou en la minant vous-même avec `geth --mordor --mine` dans Core-Geth.

Pour le travail quotidien, un testnet public est trop lent. Une chaîne privée sur votre propre machine mine un bloc dès que vous envoyez une transaction, et vous pouvez la supprimer et la relancer en quelques secondes. [[local-devnet]] montre comment en faire tourner une avec Core-Geth ou un simulateur local, réglée sur les mêmes règles EVM que le mainnet.

ETC garde son EVM alignée sur celle d’Ethereum, à quelques cas limites près, si bien que les contrats qui fonctionnent sur un testnet Ethereum se comportent de la même façon sur ETC. La différence apparaît là où une mise à niveau d’Ethereum n’a pas encore été adoptée sur ETC. Testez sur Mordor avant une mise en production sur le mainnet pour repérer ces cas.

Avant Mordor, plusieurs testnets ETC coexistaient. Mordor a été lancé le 2019-10-04 pour remplacer Morden, Kensington et Nazgul ([article de lancement](/blog/2019-10-04-mordor-testnet-launch/)), et Kotti, un réseau en preuve d’autorité, a fonctionné à ses côtés jusqu’en 2023.

Si un faucet ne fonctionne pas, demandez des fonds de testnet dans le salon dev-general du [Discord](/channels/) d’Ethereum Classic. [[chainlist|Chainlist]] ajoute Mordor à un portefeuille web3 avec ses points d’accès RPC et ses explorateurs ([Mordor sur Chainlist](https://chainlist.org/chain/63)).
