---
title: FAQ des utilisateurs
summary: Les questions fréquentes de ceux qui cherchent de l’aide pour utiliser Ethereum Classic au quotidien.
translation: machine
---

> Vous ne trouvez pas de réponse à votre question ici ? Posez-la sur le serveur [Discord](/channels/) de la communauté ETC.

Si vous voulez envoyer et recevoir de l’ETC, utiliser une des applications déployées sur Ethereum Classic, ou si vous vous demandez comment l’utiliser en toute sécurité, cette page est pour vous.

## Puis-je utiliser Ethereum Classic (ETC) comme Ethereum (ETH) ? {#can-i-use-etc-like-eth}

Oui, pour l’utilisateur final, Ethereum Classic fonctionne presque exactement comme Ethereum. Vérifiez simplement que le portefeuille, l’application, la plateforme d’échange ou le service que vous utilisez prend en charge Classic.

Comme Ethereum Classic est techniquement très proche d’Ethereum, les deux chaînes partagent tout un ensemble de guides, de tutoriels et de pas-à-pas valables pour l’une comme pour l’autre. C’est pourquoi nous recommandons vivement la lecture des [guides communautaires d’Ethereum.org](https://ethereum.org/en/learn/).

Vous pouvez aussi utiliser MetaMask avec Ethereum Classic.

## Comment utiliser ETC avec MetaMask ? {#how-do-i-use-etc-with-metamask}

Vous pouvez ajouter Ethereum Classic à MetaMask depuis le site [ChainList.org](https://chainlist.org/chain/61). Pour configurer MetaMask à la main avec un nœud RPC Ethereum Classic personnalisé, consultez le guide [MetaMask](/using-metamask-with-etc/).

## Pourquoi mes ETC n’apparaissent-ils pas quand j’utilise un portefeuille matériel avec MetaMask ? {#hardware-wallet-etc-missing-in-metamask}

Un [problème connu](https://github.com/MetaMask/metamask-extension/issues/16272) de MetaMask, ouvert depuis le 2022-10-25, l’empêche de reconnaître les ETC créés avec Ledger Live (et certains autres portefeuilles matériels). Pour le contourner, envoyez vos ETC depuis Ledger Live vers le portefeuille MetaMask configuré avec le même appareil.

## J’ai envoyé par erreur des ETC à mon adresse ETH, comment les récupérer ? {#recover-etc-sent-to-an-eth-address}

Étape 1, pas de panique. Tant que vous les avez envoyés à un compte que vous contrôlez ou que vous avez généré, vous pourrez sans doute récupérer vos fonds.

Selon le logiciel ou la plateforme d’échange que vous utilisez, les méthodes de récupération varient, et nous ne pouvons pas toutes les lister ici. Cherchez en ligne « [nom du service] recover lost ETC ». Vous devrez peut-être contacter le support du service que vous utilisez.

Par exemple, [Ledger Wallet](https://support.ledger.com/hc/en-us/articles/360019363320-Eth-recovery-).

## Pourquoi ma transaction échoue-t-elle avec MetaMask ? {#why-is-my-metamask-transaction-failing}

Pour éviter qu’une transaction soit créée plusieurs fois, chaque transaction Ethereum Classic contient un nombre appelé nonce, qui augmente à chaque envoi.

Parfois, surtout si vous envoyez une transaction avec des frais de gas bas, elle peut rester bloquée dans le mempool. MetaMask risque alors d’attribuer un mauvais nonce aux transactions suivantes.

Vous pouvez forcer MetaMask à utiliser le bon nonce en vérifiant celui de votre dernière transaction réussie sur [Blockscout](https://etc.blockscout.com/), en l’augmentant de 1, puis en [définissant le nonce à la main dans MetaMask](https://support.metamask.io/configure/transactions/how-to-customize-a-transaction-nonce/). Le champ de nonce personnalisé est désactivé par défaut, et la page de MetaMask explique comment l’activer.

## Comment consulter mes transactions Ethereum Classic ? {#how-to-view-my-transactions}

L’explorateur Ethereum Classic le plus utilisé et le plus complet est [Blockscout](https://etc.blockscout.com/), mais la section [explorateurs de blocs](/explorers/) en présente plusieurs autres.

::see-also{ids="blockscout"}

## Comment obtenir de l’ETC ? {#how-can-i-get-etc}

Ethereum Classic est listé sur presque toutes les grandes [plateformes d’échange](/exchanges/) de cryptomonnaies, où vous pouvez acheter de l’ETC en monnaie fiduciaire ou l’échanger contre d’autres cryptomonnaies.

Si vous avez une carte graphique assez récente, vous pouvez aussi le [miner](/mining/) vous-même.

## Quel portefeuille recommandez-vous pour Ethereum Classic ? {#which-wallet-to-use}

Il existe de nombreux types de portefeuilles selon votre usage. Consultez la section [portefeuilles](/wallets/) pour plus d’informations.

## Quelles applications tournent sur le réseau Ethereum Classic ? {#what-apps-run-on-etc}

De tout, des plateformes d’échange centralisées aux DEX, en passant par la DeFi, les NFT, les ponts inter-chaînes et bien plus. Consultez la section [services](/services/) pour en savoir plus.

## Y a-t-il de la DeFi sur Ethereum Classic ? {#does-ethereum-classic-have-defi}

Oui. Un écosystème de finance décentralisée, petit mais en croissance, existe sur Ethereum Classic. Consultez la catégorie d’applications [finance](/apps/) pour les nouveautés.

## Puis-je staker mes ETC ? {#can-i-stake-my-etc}

Non, du moins pas comme sur une blockchain en preuve d’enjeu. ETC est une blockchain en preuve de travail, on ne peut donc que miner, et non staker, pour sécuriser le réseau.

Certains [protocoles de prêt](/apps/) vous permettent sans doute de prêter vos ETC contre un rendement, mais ils ne font pas partie du protocole Ethereum Classic lui-même et comportent un risque de contrepartie.

## J’ai entendu dire qu’Ethereum Classic a subi des attaques à 51 %. Est-il sûr de l’utiliser ? {#is-etc-safe-after-51-attacks}

En 2020, le hashrate d’Ethereum Classic était historiquement très bas, ce qui a permis une série d’attaques à 51 %. On pense que les attaquants ont loué du hashrate et visé des plateformes d’échange par des attaques de double dépense. Ces plateformes ont perdu au total environ 10 millions de dollars en ETC.

En réponse, les clients Ethereum Classic et l’écosystème dans son ensemble ont mis en place plusieurs contre-mesures, comme des délais de confirmation plus longs sur les plateformes d’échange, ECIP-1099 et MESS. Depuis, il n’y a plus eu d’attaque à 51 %.

De plus, depuis le passage d’Ethereum à la preuve d’enjeu en 2022, ETC est devenue la plus grande chaîne minable au GPU, et son hashrate a été multiplié par 50 à 100 depuis la dernière attaque à 51 %. Il est donc extrêmement improbable qu’un réservoir de hashrate soit disponible à la location pour mener une nouvelle attaque à 51 %, et même s’il l’était, l’opération coûterait un prix prohibitif sans aucune garantie de succès.

Comme pour toutes les blockchains en preuve de travail, la possibilité d’une attaque à 51 % fait nécessairement partie de la conception du protocole. Plus le temps passe sans qu’Ethereum Classic soit attaqué de cette façon, plus les parties prenantes peuvent être confiantes que les attaques à 51 % appartiennent au passé.

Dans tous les cas, il n’est pas rentable pour un attaquant à 51 % de viser les petits détenteurs, et il ne peut pas « voler » vos ETC. Les attaquants visent en général les plateformes d’échange en effectuant des doubles dépenses sur des retraits. Jusqu’ici, les plateformes ont pu absorber ces attaques de taille relativement modeste, et elles ont mis en place les contre-mesures décrites plus haut.

MESS n’est plus actif par défaut. [[ecip-1110]] l’a désactivé dans Core-Geth lors de la mise à niveau [[spiral]], au bloc 19,250,000 le 2024-02-05.

::see-also{ids="attack-2020-08-a attack-2020-08-b attack-2020-08-c ecip-1100 ecip-1110 how-many-confirmations"}

## Pourquoi un dépôt d’ETC prend-il autant de temps ? {#how-many-confirmations}

Après les attaques à 51 % de 2020, certaines plateformes d’échange ont fixé de longs délais de dépôt pour Ethereum Classic, et le 2020-08-08 Coinbase a porté son délai de confirmation ETC à environ deux semaines. Ces longues attentes protègent la plateforme contre les doubles dépenses, mais les utilisateurs attendent plus longtemps que leurs dépôts soient crédités.

Le hashrate d’ETC a été multiplié par 50 à 100 depuis ces attaques, ce qui laisse aux plateformes d’échange la marge nécessaire pour exiger moins de confirmations.

::see-also{ids="attack-2020-08-a attack-2020-08-b attack-2020-08-c is-etc-safe-after-51-attacks"}

## Qu’est-ce qu’une blockchain ? {#what-is-a-blockchain}

Une blockchain est un type particulier de base de données distribuée. Sa caractéristique la plus importante est que personne ne la contrôle ! Il n’y a personne en qui tout le monde doit avoir confiance pour la gérer. C’est pourquoi on la dit « trustless ». Les utilisateurs soumettent des tâches dans des _transactions_, regroupées en _blocs_, eux-mêmes reliés pour former des _chaînes_.

- [How does a blockchain work - Simply Explained](https://youtu.be/SSo_EIwHSd4)
- [Blockchain In 7 Minutes](https://youtu.be/yubzJw0uiE4)
- [Blockchain Technology for Dummies - Blockchain Explained Simply](https://youtu.be/2yJqjTiwpxM)
- [Blockchain Explained](https://youtu.be/QphJEO9ZX6s)

## Qu’est-ce que l’ether ? {#what-is-ether}

L’ether est la cryptomonnaie native d’Ethereum Classic, échangée sur les plateformes sous le symbole ETC. De nouveaux ethers sont créés pour récompenser les mineurs, qui valident les transactions et les calculs exécutés sur l’EVM d’Ethereum Classic.

Ether et ETC désignent la cryptomonnaie native qui sert à payer des tâches comme l’installation de nouveaux smart contracts.
[What is Ether and Ethereum?](https://youtu.be/fjnovGRQrRE)

## Qu’est-ce que le gas ? {#what-is-gas}

Le gas est l’unité qui mesure le travail de calcul dont une transaction a besoin, par exemple pour déployer un smart contract. Chaque transaction paie son gas en ETC, ce qui décourage le spam et répartit les ressources du réseau.

- [Ethereum Gas Explained](https://youtu.be/hQ78FVSv-vs)
- [Ether vs Gas difference | Programmer explains](https://youtu.be/cZ0rYWJzeow)
- [Gas Price and Transaction Nonce](https://mirror.xyz/0x4B0728B9B1E45583bFb8bD738C9C6c8906f2841d/gYK5HwZjAHZuoZXb5FcwcKbGedfX7MbCNt7Dei6oyeM)
