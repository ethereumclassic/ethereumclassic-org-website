---
title: Une attaque contre les bootnodes impose un patch d’urgence de Core-Geth
summary: Le 2026-03-18, Core-Geth v1.12.21 (Aegis) est sorti en tant que patch d’urgence contre une attaque qui faisait planter en boucle les bootnodes d’ETC au moyen de handshakes ECIES mal formés.
aliases: [Aegis, Core-Geth v1.12.21]
caption: Core-Geth v1.12.21 corrige une attaque faisant planter les bootnodes en boucle.
translation: machine
---

[[core-geth]] v1.12.21, baptisé Aegis, a été publié le 2026-03-18 à 23:26 UTC en tant que « patch d’urgence répondant à une attaque en cours contre les bootnodes d’Ethereum Classic ». Un trafic P2P malveillant exploitait une validation des entrées manquante dans le traitement du handshake ECIES, « provoquant des plantages en boucle des nœuds au redémarrage ». La version reprenait trois correctifs en amont de go-ethereum : une longueur minimale de texte chiffré corrigée, une vérification que la clé publique distante se trouve sur la courbe attendue et un plafond de 2 Ko pour les messages de handshake RLPx. Elle ne contenait aucun changement de consensus ([Aegis](https://github.com/etclabscore/core-geth/releases/tag/v1.12.21)).

La version précédente, la v1.12.20, datait du 2024-06-10 ([Prophasis](https://github.com/etclabscore/core-geth/releases/tag/v1.12.20)). go-ethereum avait publié des avis de sécurité pour le plantage (CVE-2026-22862) le 2026-01-13 et pour la faille de courbe invalide (CVE-2026-26315) le 2026-02-18 ([GHSA-mr7q-c9w9-wh4h](https://github.com/advisories/GHSA-mr7q-c9w9-wh4h), [GHSA-m6j8-rg6r-7mv8](https://github.com/advisories/GHSA-m6j8-rg6r-7mv8)).

La page d’audit de sécurité d’ethereumclassic.com indique que la branche « était restée 21 mois sans maintenance de sécurité », que les mainteneurs d’etclabscore ont publié la v1.12.21 environ cinq heures après le signalement de l’attaque, à partir de correctifs que les core developers d’ETC avaient communiqués en privé, et qu’elle laissait quatre CVE connues non corrigées. La v1.12.22 a suivi le 2026-03-28, puis la v1.13.0 d’ethereumclassic/core-geth le 2026-09-14 ([audits de sécurité de Core-Geth](https://ethereumclassic.com/build/clients/core-geth-security-audit)).
