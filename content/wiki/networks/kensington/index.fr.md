---
title: Testnet Kensington
summary: "Un testnet éphémère en preuve de travail Ethash de juin 2019, mis en place pour essayer la mise à niveau Atlantis sur les différents clients et remplacé par Mordor en octobre de la même année."
translation: machine
---

Kensington était un testnet temporaire en preuve de travail destiné à essayer [[atlantis]] avant le mainnet. Ses fichiers de configuration ont été publiés dans le dépôt [eth-classic/kensington](https://github.com/eth-classic/kensington) le 2019-06-04, avec Atlantis fixée au bloc 100 ([ECIP-1054](https://ecips.ethereumclassic.org/ECIPs/ecip-1054)).

L’[article de lancement de Mordor](https://ethereumclassic.org/blog/2019-10-04-mordor-testnet-launch) le présente ainsi.

> Genesis de 2019, preuve de travail Ethash, Görli Testnet Initiative et ChainSafe, tests ad hoc d’`Atlantis`, Morden - nonce de départ = Kensington, prise en charge par tous les clients

Les fichiers genesis indiquent le chain ID 1337 et le network ID 88 ([genesis Multi-Geth](https://github.com/eth-classic/kensington/blob/master/mgeth.json)). Le chain ID 1337 est aussi la valeur par défaut de plusieurs chaînes de développement locales, un portefeuille qui a encore Kensington enregistré confondra donc les deux. Parity Ethereum 2.4.7, Geth Classic 6.0.6 et Multi-Geth 1.9.1 ou ultérieur pouvaient le rejoindre.

En octobre 2019, le dépôt a été mis à jour pour indiquer que [[mordor|Mordor]] l’avait remplacé.
