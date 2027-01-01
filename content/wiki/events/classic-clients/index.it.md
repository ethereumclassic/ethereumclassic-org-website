---
title: Geth e Parity pubblicano versioni per ETC
summary: Il 2016-07-27 il fork ethereumproject di go-ethereum ha pubblicato Ethereum Classic 1.4.10 senza il codice della DAO, e il 2016-07-31 Parity 1.2.3 ha corretto la stabilità di rete su entrambe le catene.
caption: Esce Geth 1.4.10 per ETC, seguito da Parity 1.2.3.
translation: machine
---

Alle 19:41 UTC del 2016-07-27 il fork ethereumproject di go-ethereum ha pubblicato Ethereum Classic 1.4.10, tag `6aaf5f3`, una “build di Geth 1.4.10 destinata esclusivamente alla rete Ethereum Classic”. Ne era stato “rimosso tutto il codice della DAO” e non servivano opzioni aggiuntive. Si teneva fuori dalla catena del fork aggiungendo il primo hash divergente alla mappa BadHash, e quattro volontari gestivano i suoi bootnode. Sarebbe poi arrivato un wallet Classic Mist ([GitHub](https://github.com/ethereumproject/go-ethereum/releases/tag/6aaf5f3)).

Ethcore ([[parity-technologies]]) aveva distribuito il [[dao-fork]] attivo per impostazione predefinita in Parity 1.2.2 il 2016-07-16 ([changelog di Parity](https://github.com/openethereum/openethereum/blob/v2.0.0/docs/CHANGELOG-1.2.md)). CoinDesk ha riferito il 2016-07-24 che Gavin Wood aveva scritto su Twitter che Ethcore stava lavorando a una versione di Parity con supporto a Ethereum Classic ([CoinDesk](http://www.coindesk.com/ethereum-hard-fork-creates-competing-currencies-support-ethereum-classic-rises/)). Parity 1.2.3 è seguito il 2016-07-31 come versione correttiva che “risolve problemi di stabilità di rete sia per la catena Ethereum HF sia per quella Ethereum classic” e che modificava la tracing API ([changelog di Parity](https://github.com/openethereum/openethereum/blob/v2.0.0/docs/CHANGELOG-1.2.md), [GitHub](https://github.com/openethereum/openethereum/releases/tag/v1.2.3)).
