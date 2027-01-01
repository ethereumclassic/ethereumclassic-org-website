---
summary: "Client Rust pour Ethereum Classic et Mordor, bâti sur Reth en amont non modifié, avec sa propre synchronisation en preuve de travail, son minage et les règles d’ETC."
translation: machine
---

Retc fait tourner Ethereum Classic et Mordor sur [Reth](https://github.com/paradigmxyz/reth), un client Ethereum écrit en Rust. Reth n’a pas de preuve de travail, Retc apporte donc sa propre synchronisation, ses vérifications Etchash et son minage, et laisse le code de Reth non modifié. Il est proposé sous les licences Apache 2.0 et MIT.

Le projet le présente comme un code nouveau à considérer comme expérimental. La première version, v0.1.0, est sortie le 2026-12-31 avec des binaires pour Linux et pour les Mac à puce Apple. La compilation à partir des sources demande Rust 1.100 ou une version plus récente. Il n’a pas de synchronisation snap. Un nœud rejoue la chaîne depuis la genèse ou part d’un instantané que le projet publie avec `retc download`.

Les mineurs se connectent via `eth_getWork` et `eth_submitWork`. Les règles de Wasp ([ECIP-1132](https://ecips.ethereumclassic.org/ECIPs/ecip-1132)) se trouvent sur la branche `forks/wasp`. La [page PQAI](/pqai/#retc) donne les commandes.
