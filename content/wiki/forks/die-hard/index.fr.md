---
title: Die Hard
summary: "La mise à niveau d’ETC du 2017-01-13, au bloc 3,000,000. Elle a gelé la bombe de difficulté, revu le coût d’EXP et ajouté la protection contre le rejeu de l’EIP-155 avec le chain ID 61."
caption: Met la bombe en pause et ajoute le chain ID 61.
translation: machine
---

Die Hard s’est activée au bloc 3,000,000 le 2017-01-13 et réunissait trois changements.

Le premier est la proposition [[ecip-1010]] d’Igor Artamonov, qui a mis en pause la bombe de difficulté. Du bloc 3,000,000 au bloc 5,000,000, l’exposant de la bombe est resté fixé à 28, et à partir du bloc 5,000,000 elle devait reprendre sa croissance avec 20 paliers (2,000,000 blocs) de retard sur son calendrier d’origine. Le but était de gagner du temps pour les décisions ultérieures sur la politique monétaire et le consensus. La bombe a été définitivement supprimée lors du [[defuse-difficulty-bomb|désamorçage de la bombe]].

Le deuxième est l’EIP-155, qui inscrit un chain ID dans les transactions signées afin qu’elles ne puissent pas être rejouées sur une autre chaîne. Ethereum Classic utilise le chain ID 61. Le troisième est l’EIP-160, qui a augmenté le coût en gas de l’opcode `EXP`.

L’annonce : [ETC Weekly Newsletter : Die Hard Fork Update Successful!](/blog/2017-01-17-die-hard-fork-upgrade/).
