---
summary: Plugin qui ajoute les règles du protocole Ethereum Classic à Hyperledger Besu, pour que Besu puisse synchroniser et valider ETC.
translation: machine
---

Betc est le plugin ETC de Besu. Il ajoute les règles d’Ethereum Classic et de Mordor à [Besu](https://github.com/hyperledger/besu), un client Ethereum écrit en Java. Il a besoin de points d’extension dont Besu en amont est dépourvu, c’est pourquoi les archives contiennent un Besu compilé à partir du fork [besu-etc/besu](https://github.com/besu-etc/besu).

La version 26.6.1-etc a été publiée le 2026-07-03 et couvre les règles jusqu’à Spiral. Elle repose sur Besu 26.6.1, la dernière branche avant que Besu ne retire la preuve de travail. Une préversion du plugin sur un Besu plus récent, avec ses propres vérifications de preuve de travail, se trouve sur la même page. Aucune des deux ne prend encore en charge Wasp ([ECIP-1132](https://ecips.ethereumclassic.org/ECIPs/ecip-1132)).
