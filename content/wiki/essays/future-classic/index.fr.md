---
title: L’avenir de Classic
summary: Un tour d’horizon de la feuille de route du développement futur et de la façon dont les décisions sont prises dans l’écosystème Ethereum Classic, à partir de son histoire et de ses principes.
translation: machine
---

Contrairement à beaucoup d’autres projets blockchain, Ethereum Classic n’a pas de comité central d’organisation qui décide de tout. Ce qui entre dans le protocole est donc déterminé par un système organique, méritocratique et émergent, et non imposé d’en haut. Cette approche n’est pas conçue pour produire une expansion explosive, mais ce compromis est fait au profit de la durabilité, et la persévérance d’Ethereum Classic l’a mis en bonne position pour sa prochaine phase de croissance, quand les effets de réseau commenceront à faire boule de neige.

Dans cette section, nous allons détailler ce processus, faire un tour d’horizon de l’état actuel d’ETC et présenter brièvement quelques mises à niveau en discussion qui pourraient se profiler pour ETC.

## Le processus de mise à niveau

Comme Bitcoin, Ethereum Classic n’a pas de feuille de route au sens classique du développement logiciel, mais un processus qui permet d’intégrer les bonnes fonctionnalités si et quand elles apparaissent et que la communauté les approuve.

### Les ECIP

Le [processus des Ethereum Classic Improvement Proposals (ECIP)](/ecips/) est la façon dont les mises à niveau d’Ethereum Classic sont discutées et examinées rigoureusement par sa communauté de développeurs. Ce processus est ouvert, et chacun peut y contribuer en rédigeant une ECIP qui sera peut-être un jour intégrée à Ethereum Classic.

### Avancer lentement sans rien casser

En général, intégrer une nouvelle fonctionnalité exige un soutien massif ou, au minimum, l’absence d’opposition significative au sein de la communauté Ethereum Classic, ce qui rend ETC, comme BTC, assez prudent dans son développement technique. Comme aucun groupe central n’oriente les décisions sur les mises à niveau, la menace d’une scission de la chaîne en cas de forte résistance fait que les hard forks d’ETC sont en général sûrs, progressifs et surtout consensuels.

Plutôt qu’une mentalité « move fast and break things », qui peut causer des pertes financières si quelque chose tourne mal, les mises à jour importantes sont en général mûries, affinées et testées pendant de longues périodes avant d’entrer dans le protocole, afin que le consensus soit réellement atteint _avant_ un fork.

On veille aussi, autant que possible, à ce que les contrats déployés dès 2015 puissent fonctionner fidèlement pour toujours et à ce que _Code is Law_ soit préservé.

Cela ne veut pas dire qu’ETC ne sait pas innover quand l’occasion se présente. Le [fork Thanos](/thanos/) en est un exemple. Il a profité de la taille croissante du DAG d’Ethereum pour renforcer la sécurité en permettant à une catégorie de GPU, autrement abandonnée, de miner l’ETC, une mise à niveau gagnant-gagnant facile pour Ethereum Classic.

### L’innovation héritée

Comme Ethereum Classic reste compatible avec l’Ethereum Virtual Machine, il hérite de toutes les innovations qui apparaissent sur les autres chaînes EVM, dont les systèmes de contrats, les outils de développement, les bibliothèques et d’autres concepts généraux financés et développés surtout pour ces autres chaînes.

Les optimistic rollups, une technologie de couche 2 prometteuse qui améliore le passage à l’échelle grâce à des transactions hors chaîne, en sont un excellent exemple. Grâce à la nature du logiciel libre et open source, des projets et des équipes sans aucun lien avec Ethereum Classic ont dépensé des millions de dollars en recherche et développement. Cette innovation, grâce à la compatibilité EVM générale, a indirectement augmenté l’utilité et la valeur d’ETC.

### Ethereum comme testnet

L’un des avantages de cette approche est qu’Ethereum Classic peut attendre et regarder d’autres chaînes prendre le risque d’intégrer de nouvelles fonctionnalités. Ce n’est qu’une fois qu’elles se sont révélées sûres et efficaces que les bonnes fonctionnalités peuvent être intégrées, avec un risque et un effort de développement minimes.

Ainsi, les autres chaînes EVM peuvent être vues comme des testnets incitatifs d’Ethereum Classic, avec des tests bien plus rigoureux que ce que pourrait offrir un testnet classique.

## Regard vers l’avenir

Cette section a été rédigée en janvier 2022, avant qu’Ethereum ne passe à la preuve d’enjeu avec [[merge|The Merge]] le 2022-09-15.

Au moment où nous écrivons, 2022 vient de commencer, et ETC entame l’année avec un regain d’activité. Une foule de nouvelles [applications](/apps/) et d’utilisateurs se sont rassemblés de façon organique, et l’écosystème ETC commence à montrer des signes d’effets de réseau, qui feront boule de neige à mesure que le réseau deviendra plus utile et plus précieux.

La croissance récente doit beaucoup à une armée grandissante de créateurs de contenu et d’influenceurs Ethereum Classic, qui produisent des [vidéos](/videos/) et des mèmes et font progresser l’adoption sur les réseaux sociaux.

### La Merge

La chaîne mainnet d’Ethereum™, malgré quelques petits retards, semble de plus en plus proche d’achever sa migration de la preuve de travail vers la preuve d’enjeu, appelée _la Merge_. Pour Ethereum Classic, ce sera un événement de premier plan, car les mineurs GPU tout juste évincés chercheront sans doute d’autres chaînes à miner, et Ethereum Classic est un choix évident.

La migration des mineurs d’ETH vers ETC devrait apporter une nouvelle vague d’intérêt pour l’écosystème Ethereum Classic, renforcer la sécurité du réseau et accélérer l’adoption et la valeur du réseau.

De plus, si des problèmes surviennent à court terme pendant ou après « la Merge », par exemple à cause de problèmes de théorie des jeux imprévus ou d’exploits du protocole liés à sa complexité accrue, Ethereum Classic sera prêt à offrir une chaîne de repli qui reste sur le protocole Ethereum éprouvé d’aujourd’hui. À long terme, le passage à la preuve d’enjeu devrait centraliser davantage le mainnet d’Ethereum™, ce qui l’exposera à d’autres formes d’attaques sociales, auxquelles ETC, là encore, restera insensible.

### Le versionnage de l’EVM

Comme Ethereum Classic vise à préserver _Code is Law_ pendant des décennies, voire des siècles, le _versionnage_ des contrats déployés sera une fonctionnalité très utile. Il apporte plusieurs avantages importants à l’exploitation et à la maintenance d’Ethereum Classic sur le long terme, en particulier parce qu’il rend bien plus facile de préserver _Code is Law_ tout en gardant la souplesse nécessaire pour faire évoluer l’exécution des contrats.

Au lieu de se demander si un changement de protocole, comme une révision du prix du gas, casserait d’anciens contrats, le versionnage garantirait que le code déployé tourne toujours sur une version compatible de l’EVM, selon le numéro du bloc où il a été déployé. De plus, les futurs contrats pourraient choisir d’activer des fonctionnalités qui casseraient sinon les anciens contrats. Ethereum Classic pourrait ainsi proposer de nouvelles technologies, comme des schémas de signature, ajouter ou modifier le comportement d’opcodes, etc., sans toucher aux applications existantes.

Même s’ils tournent sur une autre version de l’EVM, les futurs contrats pourraient toujours communiquer avec les anciens via la même API (ou une API traduite) pour rester interopérables. Le versionnage ne semble avoir aucun inconvénient apparent, en dehors de la complexité supplémentaire qu’exige sa mise en œuvre.

### La couche 2

Il devient de plus en plus clair que la seule façon raisonnable de faire passer les blockchains à l’échelle est de procéder par couches. Le Lightning Network de Bitcoin a ouvert la voie dans ce nouveau domaine prometteur, et Ethereum suit avec les state channels, les optimistic rollups, les zk-rollups et d’autres technologies émergentes.

La couche 2 promet des garanties suffisantes de décentralisation et d’absence de tiers de confiance, avec un débit de transactions bien plus élevé, en gérant l’état hors chaîne et en utilisant la chaîne de base pour régler cet état. En théorie, beaucoup de systèmes de couche 2 n’ont pas de limite supérieure au nombre de transactions par seconde, et peuvent répondre à des usages à l’échelle d’une civilisation.

Avec son EVM et son engagement envers une preuve de travail qui finira par dominer le minage sur ETCHash, Ethereum Classic sera l’un des rares choix de couche de base de niveau souverain capable de prendre en charge toute la gamme des solutions de L2.
