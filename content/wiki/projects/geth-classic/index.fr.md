---
summary: "Client ETC en Go de Diego LL, qui suit go-ethereum en amont et ajoute la prise en charge native du mainnet ETC (--classic) et de Mordor."
translation: machine
---

Getc, abréviation de Go Ethereum Classic, est un fork de [go-ethereum](https://github.com/ethereum/go-ethereum) qui suit ses versions actuelles et ajoute les règles d’Ethereum Classic et de Mordor. [[diego-ll]] le maintient, ainsi que [[core-geth]], qui repose sur une version plus ancienne de go-ethereum. Les versions de Classic Geth de 2016 à 2019 provenaient d’un fork antérieur et distinct.

La version v1.17.12-etc.1 a été publiée le 2026-12-23 pour Linux, macOS et Windows. Elle vise une limite de gas par bloc de 8 millions lors du minage et ajoute l’API `trace_`. Les règles de consensus n’ont pas changé.

Getc ouvre un répertoire de données créé par Core-Geth avec ses réglages par défaut sans nouvelle synchronisation, mais son premier démarrage réécrit les réglages enregistrés. Sauvegardez donc d’abord le répertoire. Définissez `--datadir`, car le dossier par défaut est celui qu’utilise le Geth ordinaire. Les règles de Wasp ([ECIP-1132](https://ecips.ethereumclassic.org/ECIPs/ecip-1132)) se trouvent sur la branche `forks/wasp` et ne figurent encore dans aucune version publiée. La [page PQAI](/pqai/#geth-classic) donne les commandes.
