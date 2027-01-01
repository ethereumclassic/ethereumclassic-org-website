---
title: FAQ des mineurs
summary: Les questions fréquentes de ceux qui veulent miner la blockchain en preuve de travail Ethereum Classic.
translation: machine
---

> Vous ne trouvez pas de réponse à votre question ici ? Posez-la sur le serveur [Discord](/channels/) de la communauté ETC. Le canal `#trading` du Discord ETC devrait particulièrement vous intéresser.

Vous êtes mineur, ou vous voulez apprendre à miner de l’ETC ? Cette page est pour vous.

## De quel matériel ai-je besoin pour miner de l’ETC ? {#what-hardware-do-i-need-to-mine-etc}

Les deux grandes catégories de matériel pour miner Ethereum Classic sont les GPU et les ASIC, et chacune offre de nombreuses options. La section [matériel de minage](/mining-hardware-guide/) propose un court guide pour vous aider à choisir.

## Quels logiciels puis-je utiliser pour miner de l’ETC ? {#what-software-can-i-use-to-mine-etc}

Plusieurs options existent selon votre système d’exploitation. Consultez la section [logiciels de minage](/mining-software/) pour trouver les bons outils. Vous trouverez aussi des tutoriels vidéo en ligne en cherchant « How to mine Ethereum Classic ».

## Je minais de l’ETH. Que dois-je faire pour passer à ETC ? {#switching-from-mining-eth}

Ethereum a arrêté le minage en preuve de travail lors de la Merge, le 2022-09-15. ETC utilise Etchash, une version d’Ethash dont la durée d’époque est doublée (ECIP-1099, active depuis le bloc 11,700,000). Les mêmes GPU et ASIC fonctionnent donc, et il suffit de diriger votre mineur vers un pool qui prend en charge ETC.

## Qu’est-ce qu’un pool de minage ? {#what-is-a-mining-pool}

Comme Ethereum Classic bénéficie d’un hashrate élevé, il est très peu probable qu’un petit mineur solo ait la chance de miner un bloc seul. C’est pourquoi, à moins d’avoir une grosse exploitation, les mineurs solo rejoignent en général un pool de minage pour recevoir des récompenses plus petites mais plus régulières, proportionnelles au hashrate qu’ils apportent.

## Quels pools de minage prennent en charge ETC ? {#which-mining-pools-support-etc}

Vous trouverez la liste des pools qui prennent en charge Ethereum Classic dans la section [pools de minage](/mining-pools/), et des mesures sur la taille de ces pools dans la section [moniteurs de réseau](/network-monitors/).

## Quel est le meilleur pool de minage ? {#which-mining-pool-is-best}

Cherchez un pool aux frais bas et assez grand pour trouver des blocs assez régulièrement. Il n’est pas forcément souhaitable de rejoindre le plus gros pool, car répartir le hashrate entre différents pools aide à garder Ethereum Classic décentralisé.

## Est-il rentable de miner de l’ETC ? {#is-it-profitable-to-mine-etc}

L’essentiel du hashrate d’ETC vient aujourd’hui d’ASIC Etchash, bien plus efficaces que les GPU. La rentabilité du minage dépend de l’efficacité et de l’échelle de votre matériel, et surtout du prix que vous payez l’électricité.

Certains utilisateurs choisissent de miner à perte, car cela leur permet d’obtenir des ETC « neufs », sans aucun historique, pour leurs transactions.

::see-also{ids="is-etchash-asic-resistant ecip-1099"}

## Quel est l’algorithme de minage d’Ethereum Classic ? {#which-mining-algorithm}

Ethereum Classic utilise l’algorithme de minage [Etchash](https://github.com/eth-classic/etchash), une version de l’Ethash d’Ethereum qui double la durée d’époque pour que le DAG grossisse deux fois moins vite ([ECIP-1099](https://ecips.ethereumclassic.org/ECIPs/ecip-1099), active depuis la mise à niveau Thanos au bloc 11,700,000 le 2020-11-28). Le matériel qui minait l’ETH avant la Merge peut aussi miner l’ETC.

## Quelle est la récompense de bloc d’Ethereum Classic ? {#what-is-the-block-reward}

La principale source de revenus des mineurs est la récompense de base fixe définie par ECIP-1017. Tous les 5 millions de blocs, elle baisse de 20 %, un peu comme le halving de Bitcoin, et depuis le bloc 25,000,001 le 2026-07-22 elle s’élève à 1.6384 ETC par bloc.

Les mineurs doivent aussi tenir compte de 3 autres sources de revenus pour calculer leur rentabilité, qui dépendent surtout de l’utilisation du réseau :

- Frais de transaction
- Taux d’oncles
- MEV (Miner Extractable Value)

## L’algorithme de minage d’Ethereum Classic résiste-t-il aux ASIC ? {#is-etchash-asic-resistant}

Ethash a été conçu à l’origine pour être gourmand en mémoire, afin de rendre les ASIC (comme ceux conçus pour l’algorithme SHA256 de Bitcoin) non rentables.

Avec le temps, on a compris que [la résistance aux ASIC n’existe pas](https://bobsummerwill.com/2020/02/02/asic-resistance-is-a-myth/). Tôt ou tard, tout algorithme de minage rentable pousse les concepteurs de puces à l’optimiser, et c’est ce qui est arrivé à Ethash (puis, par héritage, à Etchash).

Plusieurs fabricants vendent aujourd’hui des ASIC Etchash. La série Antminer E9 de [[bitmain|Bitmain]] a été mise en vente en juillet 2022, et [[jasminer|Jasminer]] fabrique les séries X4 et X16. À hashrate égal, ces machines consomment moins d’énergie qu’un GPU.

::see-also{ids="ecip-1099 is-it-profitable-to-mine-etc"}

## Quel pourcentage de la récompense de bloc d’ETC revient aux mineurs ? {#how-much-reward-goes-to-miners}

100 %. Contrairement à beaucoup d’autres projets, qui reversent une part des récompenses de bloc à une trésorerie centralisée, ETC reste entièrement neutre sur ce point. En 2021, une [proposition de trésorerie](https://etccooperative.org/posts/2021-09-20-withdraws-support-for-ecip-1098) de ce type a été rejetée par la communauté ETC.

::see-also{ids="ecip-1098 ecip-1017"}

## Ethereum Classic va-t-il passer son algorithme de minage à SHA3 ? {#is-etc-switching-to-sha3}

Non. ECIP-1049, la proposition de 2019 visant à faire passer l’algorithme de minage d’ETC à Keccak-256 (SHA3), a été retirée.

Avant le passage d’Ethereum à la preuve d’enjeu, un débat était en cours sur le passage d’ETC à SHA3, en partie pour se défendre contre « The Flood », ce hashrate dormant qui aurait pu servir à attaquer la chaîne à 51 % après la Merge.

Depuis la Merge, loin d’être attaquée, ETC est au contraire devenue le « super-prédateur » de la famille d’algorithmes Ethash, ce qui rend une attaque à 51 % bien plus difficile. Passer à un tout nouvel algorithme SHA3 sacrifierait cette position sûre, et la question n’est plus activement débattue.

::see-also{ids="ecip-1049"}

## ETC passera-t-il à la preuve d’enjeu à l’avenir ? {#will-etc-switch-to-proof-of-stake}

Tout changement d’Ethereum Classic est techniquement *possible*, mais un passage à la preuve d’enjeu est en pratique intenable, car un consensus s’est formé autour de la supériorité de la preuve de travail en matière de résistance à la censure. Toute proposition d’introduire la preuve d’enjeu sur Ethereum Classic serait d’abord tournée en ridicule, et si on l’imposait dans le code des clients, elle provoquerait une scission en deux chaînes. Quoi qu’il arrive, une version d’Ethereum Classic restera en preuve de travail, ce qui rend les tentatives d’introduire la PoS largement vaines.

Pour en savoir plus, consultez la section [preuve de travail](/why-proof-of-work/).

## Qu’est-ce qu’un oncle ? {#what-is-an-uncle}

Plusieurs mineurs sont en concurrence pour ajouter des blocs à la blockchain. Inévitablement, certains perdent. La blockchain fait référence aux blocs perdants pour se rendre plus sûre. Ces blocs perdants qui contribuent à la sécurité de la blockchain sont appelés _oncles_. Le terme vient du fait que chaque bloc a un bloc _parent_ qui le précède. Les blocs perdants ne sont pas des parents, mais ils restent apparentés aux parents. Ce sont donc en quelque sorte des oncles.

- [All About Ethereum - Uncles](https://youtu.be/iIhxtuIhT_g)
