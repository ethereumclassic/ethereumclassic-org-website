---
title: FAQ des développeurs
summary: Les questions fréquentes de ceux qui veulent contribuer à Ethereum Classic ou construire des applications dessus.
translation: machine
---

> Vous ne trouvez pas de réponse à votre question ici ? Posez-la sur le serveur [Discord](/channels/) de la communauté ETC. Le canal `#dev-general` du Discord ETC devrait particulièrement vous intéresser.

Vous voulez apprendre à construire une application ou un protocole sur Ethereum Classic ? Cette page est pour vous.

## Quel genre d’applications puis-je construire sur ETC ? {#what-can-i-build-on-etc}

Comme ETC utilise l’EVM Turing-complète, tout système de smart contracts peut y être déployé, des multisigs à la DeFi, en passant par les NFT, et partout où vos rêves vous mèneront. Toute application déployable sur Ethereum peut aussi être déployée sur Ethereum Classic.

D’autres chaînes ont déjà censuré certaines applications et transactions. Si vous voulez que votre application s’exécute exactement comme elle a été programmée, sans interruption, censure ou ingérence d’un tiers, pensez à la déployer sur Ethereum Classic !

Pour des exemples d’applications déployées sur Ethereum Classic, consultez la section [applications](/apps/).

## Quelle différence entre ETH et ETC pour écrire des applications ? {#eth-vs-etc-for-app-developers}

Aucune pour l’écriture des contrats. Vous pouvez utiliser les mêmes outils de développement et le même langage de programmation (notamment Solidity) qu’avec Ethereum.

La principale différence avec Ethereum est qu’ETC a un autre écosystème d’applications, donc les contrats déjà déployés avec lesquels vous pouvez interagir directement ne sont pas les mêmes. Si vous devez vous brancher sur un actif existant d’Ethereum, vous pouvez utiliser un actif wrappé, des [ponts inter-chaînes](/apps/), ou même envisager de déployer votre propre version de ces actifs.

## Comment développer des applications pour Ethereum Classic ? {#how-to-develop-apps}

Consultez la section [guides de développement](/development-guides/), ainsi que la section [développement](/development/), pour des tutoriels et des outils qui vous aideront à déployer sur Classic.

## Comment déployer sur la blockchain Ethereum Classic ? {#how-to-deploy-to-etc}

Procurez-vous d’abord un peu d’ETC pour payer le gas du déploiement de votre contrat, puis assurez-vous de déployer sur le réseau Ethereum Classic (Chain ID 61) et non sur le réseau Ethereum (Chain ID 1).

::see-also{ids="mainnet"}

## Existe-t-il des points d’accès RPC publics pour déployer sur ETC ? {#are-there-public-rpc-endpoints}

Oui. Si vous ne voulez pas faire tourner, synchroniser et entretenir votre propre nœud Ethereum Classic, plusieurs points d’accès publics sont disponibles gratuitement.

Consultez la section [points d’accès RPC](/rpc-endpoints/), ainsi que [ChainList.org](https://chainlist.org/chain/61).

## Puis-je obtenir un financement pour développer sur Ethereum Classic ? {#can-i-get-funding}

Plusieurs programmes ont encouragé le développement sur ETC. L’un d’eux est l’[ETC Grants DAO](/etc-grants-dao/), pour laquelle BITMAIN et ANTPOOL ont promis 10 millions de dollars en juillet 2022. L’ETC Cooperative l’a quittée fin 2024 et BITMAIN la gère depuis. Demandez si un programme accepte des candidatures avant de compter dessus.

Comme Ethereum Classic n’a pas de trésorerie centralisée, toutes les contributions au projet sont financées de l’extérieur. Cela comprend le temps que donnent les contributeurs comme les incitations financières venues de tiers.

## Comment aider au développement du protocole Ethereum Classic ? {#how-to-help-protocol-development}

Vous pouvez soumettre des propositions de mise à niveau du protocole via le processus [ECIP](/ecips/). Vous pouvez aider à maintenir le code des clients en vous rendant sur les dépôts GitHub des [clients](/clients/) que vous souhaitez soutenir.

::see-also{ids="ecip-1000"}
