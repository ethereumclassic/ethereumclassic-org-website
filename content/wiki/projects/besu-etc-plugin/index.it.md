---
summary: Plugin che aggiunge le regole di protocollo di Ethereum Classic a Hyperledger Besu, così che Besu possa sincronizzare e convalidare ETC.
translation: machine
---

Betc è il Besu ETC Plugin. Aggiunge le regole di Ethereum Classic e di Mordor a [Besu](https://github.com/hyperledger/besu), un client Ethereum scritto in Java. Richiede punti di estensione che il Besu upstream non ha, quindi gli archivi contengono un Besu compilato dal fork [besu-etc/besu](https://github.com/besu-etc/besu).

La versione 26.6.1-etc è uscita il 2026-07-03 e copre le regole fino a Spiral. È basata su Besu 26.6.1, l'ultima linea prima che Besu rimuovesse la Proof of Work. Nella stessa pagina c'è una pre-release del plugin su un Besu più recente, con controlli Proof of Work propri. Nessuna delle due supporta ancora Wasp ([ECIP-1132](https://ecips.ethereumclassic.org/ECIPs/ecip-1132)).
