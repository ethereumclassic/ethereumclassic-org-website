---
summary: Client in Go per Ethereum Classic e per la testnet Mordor, un derivato di go-ethereum che integra le versioni a monte, mantenuto da Diego LL.
translation: machine
---

Core-Geth è un derivato di [go-ethereum](https://github.com/ethereum/go-ethereum) che mantiene l'RPC, la CLI e l'organizzazione dello storage originali, aggiungendo la configurazione per Ethereum Classic, la testnet Mordor e altre catene proof-of-work. Ethereum Classic Core lo ha annunciato il 2020-03-05 come una distribuzione di go-ethereum. Il 2020-05-21 ETC Labs Core ha pubblicato una guida per gli operatori di nodi che passavano da Parity a Core-Geth.

La [[etc-cooperative]] ha annunciato il 2021-12-22 di finanziare lo sviluppo di Core-Geth. Oggi il client è mantenuto da [[diego-ll]]. Le versioni vengono pubblicate dal repository `etclabscore/core-geth` con licenza LGPL-3.0, con build per Linux, macOS, Windows e diverse piattaforme ARM. L'ultima versione al momento in cui scriviamo è la v1.12.23, pubblicata il 2026-08-14, che porta indietro la decodifica ritardata dei messaggi p2p di go-ethereum.

Il client si sincronizza in modalità snap o full e conserva tutta la storia con `--gcmode archive`. Il testo di [[ecip-1100]] usa `etclabscore/core-geth` come implementazione di riferimento di MESS.

Il lavoro su Wasp ([ECIP-1132](https://ecips.ethereumclassic.org/ECIPs/ecip-1132)) si trova nel branch `forks/wasp` e al 2026-12-28 non è incluso in nessuna versione. La maggior parte dei nodi della rete usa Core-Geth, e la [pagina PQAI](/pqai/) riporta i comandi per gli altri quattro.
