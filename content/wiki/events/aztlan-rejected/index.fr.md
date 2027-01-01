---
title: La mise à niveau Aztlán est abandonnée
summary: Le 2020-02-26, un appel des core developers a décidé de rejeter Aztlán, son correctif Phoenix et un patch de testnet, après que des problèmes liés à l’EIP-2200 eurent cassé les deux testnets, et de réécrire Phoenix de zéro.
caption: Les bugs de l’EIP-2200 coulent Aztlán et Phoenix repart de zéro.
translation: machine
---

Aztlán ([[ecip-1061]]) a apporté l’EIP-2200 à ETC sans l’EIP-1884 et a été activé sur les testnets [[mordor|Mordor]] et [[kotti|Kotti]]. Puis les correctifs se sont accumulés. Le 2020-02-20, [[meowsbits]] a exposé l’enchaînement des faits. La proposition [[ecip-1078]] avait remplacé l’EIP-2200 par l’EIP-1283 et l’EIP-1706, Greg estimait que l’EIP-2200 était mal implémentée dans go-ethereum, Multi-Geth et Parity, les clients ont été corrigés, et le correctif « casserait Kotti et Mordor », si bien que la proposition [[ecip-1086]] a proposé une dérogation pour les testnets ([meowsbits](https://gist.github.com/meowsbits/ddf54e7cb225e7f89b3ed0b7d92b8a37)).

> Donc maintenant, personne ne sait vraiment avec certitude ce que l’EIP2200 était censée faire

Le 2020-02-21, [[talha-cross]] a ouvert une pull request pour rejeter les trois « en raison de préoccupations de sécurité et de stabilité, et pour passer à la rédaction d’une proposition phoenix de zéro » ([GitHub](https://github.com/ethereumclassic/ECIPs/pull/297)). L’appel s’est tenu sur Discord le 2020-02-26 à 13:00 UTC ([ethereumclassic.org](https://ethereumclassic.org/blog/2020-02-26-core-devs-call-phoenix-upgrade-from-scratch/)). Son compte rendu fait état d’un « accord général pour rejeter aztlan (1061), le correctif phoenix (1078) et le correctif de testnet (1086) », d’un consensus approximatif pour faire passer la proposition [[ecip-1088]] en dernier appel, et de testnets « revenant à la chaîne agharta » ([GitHub](https://github.com/ethereumclassic/ECIPs/issues/298)). [[yaz-khoury]] a fusionné le rejet à 15:16 UTC ([GitHub](https://github.com/ethereumclassic/ECIPs/pull/297)). Le nouveau fork [[phoenix]] a ensuite été fixé au bloc 10,500,839 du mainnet ([GitHub](https://github.com/ethereumclassic/ECIPs/issues/298)).
