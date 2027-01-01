---
summary: Client Go pour Ethereum Classic et le testnet Mordor, dérivé en aval de go-ethereum qui en fusionne les versions, maintenu par Diego LL.
translation: machine
---

Core-Geth est un dérivé en aval de [go-ethereum](https://github.com/ethereum/go-ethereum) qui conserve le RPC, la CLI et le format de stockage d’origine tout en ajoutant la configuration d’Ethereum Classic, du testnet Mordor et d’autres chaînes en preuve de travail. Ethereum Classic Core l’a annoncé le 2020-03-05 comme une distribution de go-ethereum. Le 2020-05-21, ETC Labs Core a publié un guide pour les opérateurs de nœuds passant de Parity à Core-Geth.

L’[[etc-cooperative]] a annoncé le 2021-12-22 qu’elle finançait le développement de Core-Geth. [[diego-ll]] maintient aujourd’hui le client. Les versions sont publiées depuis le dépôt `etclabscore/core-geth` sous licence LGPL-3.0, avec des builds pour Linux, macOS, Windows et plusieurs cibles ARM. La dernière version au moment de la rédaction est la v1.12.23, publiée le 2026-08-14, qui reprend le décodage différé des messages p2p de go-ethereum.

Le client se synchronise en mode snap ou full et conserve tout l’historique avec `--gcmode archive`. Le texte d’[[ecip-1100]] prend `etclabscore/core-geth` comme implémentation de référence de MESS.

Les travaux sur Wasp ([ECIP-1132](https://ecips.ethereumclassic.org/ECIPs/ecip-1132)) se trouvent sur la branche `forks/wasp` et ne figurent dans aucune version publiée au 2026-12-28. La plupart des nœuds du réseau font tourner Core-Geth, et la [page PQAI](/pqai/) donne les commandes pour les quatre autres.
