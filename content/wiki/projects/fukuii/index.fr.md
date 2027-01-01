---
summary: "Client d’exécution en Scala 3 de Chippr Robotics, prolongement de Mantis d’IOHK, qui fait tourner nativement Ethereum Classic et Mordor avec la preuve de travail Etchash."
translation: machine
---

Fukuii prolonge Mantis, le client Scala qu’Input Output a écrit pour Ethereum Classic. [[chippr-robotics]] le maintient. C’est une base de code à part entière, qui n’est bâtie ni sur go-ethereum, ni sur Reth, Nethermind ou Besu, et elle fonctionne avec Java 25 ou une version plus récente.

La version 1.0.0 a été publiée le 2026-12-28. Elle stocke la chaîne selon une nouvelle organisation, de sorte qu’un nœud qui utilisait une version antérieure doit se synchroniser de nouveau une fois. La synchronisation SNAP est activée par défaut pour Ethereum Classic et Mordor. La version contient les règles Wasp de l’[ECIP-1132](https://ecips.ethereumclassic.org/ECIPs/ecip-1132) désactivées, sans bloc d’activation pour l’un ou l’autre réseau. Un nœud a besoin d’une version ultérieure avant le fork.

JSON-RPC écoute sur 127.0.0.1:8546, et non sur le port 8545 qu’utilisent la plupart des autres clients. Les mineurs peuvent se connecter au nœud via Stratum, qui reste désactivé tant qu’il n’est pas activé dans la configuration. Le projet publie une archive tar, un zip, une archive Java, un paquet Ubuntu, un installateur Windows et une image de conteneur signée. La [page PQAI](/pqai/#fukuii) donne les commandes.
