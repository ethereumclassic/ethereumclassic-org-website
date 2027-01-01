---
title: Entrer dans 2027 avec un site NeoClassic
summary: Le site d’Ethereum Classic a été reconstruit, avec une nouvelle identité NeoClassic, un suivi des mises à niveau PQAI, une chronologie depuis le bloc 0, des graphiques qui remontent à 2015 et une page pour chaque ECIP.
imageAlt: La nouvelle page d’accueil en thème sombre, une statue verte tramée de la Justice tenant sa balance à côté des mots Code is Law
translation: machine
---

Nous avons reconstruit ethereumclassic.org de zéro. La Justice vous accueille sur la nouvelle page d’accueil, et en faisant défiler vous passez devant son socle, son épée, sa balance et son bandeau, un pour chaque principe d’Ethereum Classic. En dessous viennent les dernières actualités, l’histoire de la chaîne dessinée comme un circuit imprimé et des chiffres en direct du réseau.

Les anciens articles, vidéos et guides nous ont suivis, et les anciennes adresses mènent aux nouvelles pages.

## Suivre les mises à niveau PQAI

Deux mises à niveau du réseau sont prévues en 2027. [Wasp](/wasp/) est attendue sur le mainnet au premier trimestre et permet aux comptes ordinaires d’exécuter du code de contrat. [Stinger](/stinger/) est attendue au deuxième, et permet aux comptes de passer à des signatures qu’un ordinateur quantique ne peut pas falsifier.

Chaque nœud doit être mis à jour pour les deux, ce qui en fait une bonne année pour changer aussi de client. Core-Geth tourne sur 92 % des 487 nœuds que nous comptons, si bien qu’un bug dans ce client toucherait la majeure partie du réseau. La [page PQAI](/pqai/) suit le passage à une répartition égale entre cinq clients. Choisissez-en un et elle vous donne les commandes pour l’installer, le démarrer et le mettre à jour.

![La page PQAI, avec le calendrier des mises à niveau à gauche et à droite un diagramme où la part de Core-Geth parmi les nœuds passe de 92 % aujourd’hui à un objectif de 49 %](./pqai.webp)

## Lire l’histoire depuis le bloc 0

La [Chronologie](/timeline/) compte 235 entrées, du lancement de Frontier en 2015 aux forks encore à venir. Filtrez-la sur les [forks](/timeline/?type=fork) pour trouver une mise à niveau et son numéro de bloc, ou sur les incidents pour lire l’histoire de The DAO et des attaques à 51 %. [ETC uniquement](/timeline/?etc=1#timeline-view) laisse de côté ce qui s’est passé sur Ethereum après la scission.

![La chronologie filtrée sur les forks, en commençant par Frontier, Ice Age, Homestead et le DAO Fork](./timeline.webp)

## Vérifier les chiffres de la chaîne

[Statistiques](/stats/) montre le réseau tel qu’il est aujourd’hui, avec le hashrate, l’offre, les frais, les nœuds et la date de la prochaine baisse de la récompense. Les chiffres de la chaîne viennent de nœuds publics tenus par différents fournisseurs, et deux d’entre eux doivent concorder avant que nous affichions un nombre.

Il y a aussi 28 [graphiques](/stats/charts/) qui retracent le chemin parcouru. Le graphique du hashrate commence le 2015-07-31, au lendemain de la genèse, et le bond de 2022 correspond aux mineurs arrivés d’Ethereum après The Merge.

![Le graphique du hashrate de 2015 à la fin 2026, plat jusqu’en 2022, avec des pics au-dessus de 300 TH/s en 2022 et 2025](./hashrate-chart.webp)

Cherchez aussi Le jour qui donnera raison à ETC. On y estime quand Ethereum Classic aura derrière lui plus de travail total qu’Ethereum n’en avait lorsqu’il a abandonné le minage. L’estimation du jour tombe en mai 2033, et elle bouge avec le hashrate.

## Consulter n’importe quel ECIP

Les 99 Ethereum Classic Improvement Proposals ont tous une page ici, avec les personnes qui les ont rédigés et les forks qui les ont mis en œuvre. Le [tableau](/ecips/) se filtre par statut et par type, pour voir les [14 qui sont finalisés](/ecips/?status=final) ou parcourir les brouillons.

![Le tableau des ECIP filtré sur les 14 propositions finalisées](./ecips.webp)

## Trouver des portefeuilles, des plateformes d’échange et des personnes

Le site a des pages pour 578 projets qui ont pris en charge ETC au fil des ans. Les [portefeuilles](/wallets/), [plateformes d’échange](/exchanges/) et [applications](/apps/) encore en activité sont classés selon ce qu’ils font. Les 209 qui ont fermé ou abandonné ETC gardent leurs pages sous [Retirés](/retired/), et quand le site d’un projet a disparu, nous renvoyons vers une copie archivée s’il en existe une.

[Personnes](/people/) présente ceux qui ont bâti et financé Ethereum Classic et écrit à son sujet, avec des liens vers leur travail. Tout se relie dans l’[Atlas](/atlas/), une carte où chaque point est une page et chaque trait un lien entre deux d’entre elles.

![L’Atlas, une carte de points colorés avec des amas autour des Plateformes d’échange, des Portefeuilles, des Retirés, des Vidéos et de l’ETC Cooperative](./atlas.webp)

## Chercher sans Algolia

Appuyez sur `/` sur n’importe quelle page pour chercher à la fois dans le wiki, les articles, les vidéos et les actualités. Les résultats sont regroupés par type, et un fork ou un projet que vous nommez arrive en tête. [Explorer](/explore/) propose la même recherche, avec des points de départ en dessous.

![Les résultats d’une recherche sur Thanos, avec le fork en premier, puis un événement, une personne et un programme de minage](./search.webp)

L’ancien site envoyait les recherches à Algolia, une entreprise extérieure. Nous ne l’utilisons plus. La nouvelle recherche repose sur [Pagefind](https://pagefind.app/), qui construit un index du site à chaque publication. Votre navigateur télécharge depuis notre serveur les parties de cet index dont il a besoin et fait la recherche lui-même, si bien que ce que vous tapez n’est pas envoyé à une autre entreprise.

Nous n’avons ainsi plus de clé de recherche à protéger. Nous avons dû considérer celle d’Algolia comme copiée après l’[incident de sécurité de novembre](/blog/2026-12-05-security-advisory-website-build-pipeline-incident/).

## Suivre les actualités

[Actualités](/news/) rassemble au même endroit nos articles, nos vidéos, les versions des clients et les retombées dans la presse. Pour suivre sans passer par le site, abonnez-vous à l’un des [flux](/feeds/).

## Langues, vie privée et données

Le site existe en 17 langues, en thème clair et en thème sombre. La plupart des traductions sont faites par une machine, et une page sans traduction s’affiche en anglais. Si un passage se lit mal dans votre langue, merci de nous envoyer une correction.

Nous ne déposons aucun cookie et n’utilisons ni script de suivi ni publicité. Les polices viennent de notre propre serveur, et un lecteur vidéo ne se charge que lorsque vous lancez la lecture. La page [Mentions légales](/legal/) donne les détails.

Les développeurs et les agents d’IA peuvent ajouter `.md` à l’adresse d’un article ou d’une page du wiki pour l’obtenir en Markdown. [llms.txt](/llms.txt) recense ce qui se trouve ici, et l’ensemble des liens entre les pages se télécharge en un seul fichier, [graph.json](/graph.json).

## Aidez-nous à l’améliorer

Ethereum Classic n’appartient à personne, et chacun peut modifier ce site. Les articles et les pages du wiki ont un crayon pour les modifier et un drapeau pour signaler un problème. Le code et tout le contenu sont [sur GitHub](https://github.com/ethereumclassic/ethereumclassic-org-website).

Si vous travaillez avec un agent d’IA, il peut lui aussi ouvrir des pull requests. Dans les semaines à venir, nous publierons des instructions écrites pour les agents, qui expliquent comment ajouter ou corriger une page, vérifier la modification et l’envoyer en relecture.

Si votre projet manque, ou si nous nous sommes trompés à son sujet, dites-le-nous.

## Bonne année

Ethereum Classic commence 2027 avec deux mises à niveau en route, cinq clients pour les faire tourner et une nouvelle maison sur le web. Nous sommes confiants pour la suite.

Bonne année, et en avant ! 🐐
