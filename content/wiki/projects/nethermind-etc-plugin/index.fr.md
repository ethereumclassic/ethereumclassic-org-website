---
summary: "Plugin qui ajoute la prise en charge du mainnet ETC (chaîne 61) et de Mordor au client Nethermind, lancé avec --config classic."
translation: machine
---

Netc est le plugin ETC de Nethermind. Il apprend à [Nethermind](https://github.com/NethermindEth/nethermind), un client Ethereum écrit en C#, les règles d’Ethereum Classic et de Mordor. Chaque version est proposée sous forme de plugin seul et de paquet avec Nethermind pour Linux, macOS et Windows.

La version v2.3.0.2 a été publiée le 2026-12-09, compilée sur Nethermind 2.3.0. Elle corrige deux erreurs de consensus sur le mainnet ETC, et ses notes recommandent la mise à niveau pour tous les nœuds du mainnet. Les configurations `classic` et `mordor` utilisent la synchronisation snap et servent JSON-RPC sur 127.0.0.1:8545.

Les mineurs se connectent via `eth_getWork` et `eth_submitWork`. Les règles de Wasp ([ECIP-1132](https://ecips.ethereumclassic.org/ECIPs/ecip-1132)) se trouvent sur la branche `forks/wasp` et ne figurent encore dans aucune version publiée. La [page PQAI](/pqai/#nethermind-etc-plugin) donne les commandes.
