---
title: Publication de Geth Classic
summary: Le 2026-07-04, Geth Classic v1.17.3-etc.1 est sorti comme première version stable d’un nouveau client ETC conçu comme un fork minimal en preuve de travail du go-ethereum d’origine.
aliases: [Geth Classic v1.17.3-etc.1]
caption: Un nouveau client ETC forké à partir du go-ethereum d’origine.
translation: machine
---

[[geth-classic]] v1.17.3-etc.1 a été publié le 2026-07-04 à 22:35 UTC, première version du projet à ne pas être marquée comme préversion. Une préversion v1.16.8-etc.1 était sortie le 2026-03-31, et la v1.17.4-etc.1 a suivi le 2026-08-02 ([versions](https://github.com/go-ethereum-classic/go-ethereum-classic/releases)).

[[diego-ll]] a présenté le client lors du [[community-call-55]] le 2026-06-26. Il l’a décrit comme un nouveau fork du go-ethereum d’origine avec « environ neuf » commits ajoutés à une version choisie, qui réintroduisent la preuve de travail et les spécificités d’ETC, comme la politique monétaire et les blocs d’activation des hard forks, avec [[core-geth]] comme source de référence. Le code de preuve de travail que go-ethereum a supprimé après The Merge a dû être ressuscité pour compiler avec l’architecture moderne. Il a indiqué que core-geth pourrait à terme être abandonné au profit de Geth Classic, mais qu’il continuerait à maintenir core-geth et n’obligerait personne à migrer. Une migration à sens unique de la base de données de core-geth vers Geth Classic était en cours de test ([Community Call 55](https://github.com/ethereumclassic/community-calls/blob/main/calls/20260626_055.md)).
