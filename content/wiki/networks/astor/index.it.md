---
title: Testnet Astor
summary: Una testnet sperimentale per la Proof of Work con Keccak-256, la modifica del mining proposta in ECIP-1049, con chain ID 212 in Hyperledger Besu dal 2021 fino alla sua rimozione da Besu nel 2023.
translation: machine
---

Astor era una testnet per il mining con Keccak-256 (SHA3) al posto di Ethash, la modifica proposta da [[ecip-1049]]. Il [post sul lancio di Mordor](https://ethereumclassic.org/blog/2019-10-04-mordor-testnet-launch) la elenca tra le testnet di ETC del 2019.

> Genesi 2019, Proof-of-Work SHA3, nessun supporto dei client, testnet sperimentale

Hyperledger Besu aggiunse una configurazione Astor il 2021-03-14 con chain ID 212 ed ECIP-1049 attivo dal blocco genesi ([Besu PR 2017](https://github.com/besu-eth/besu/pull/2017)). Una pull request di Core-Geth per il mining Keccak conteneva una configurazione Astor con network ID e chain ID 212, e fu chiusa senza essere integrata ([Core-Geth PR 369](https://github.com/etclabscore/core-geth/pull/369)). Gli appunti della call dei core developer del 2022-02-23 descrivono così lo stato dei lavori.

> Il supporto per Astor è già integrato in Besu. C'è una pull request per core-Geth (e su Astor sono stati minati blocchi con successo), ma serve un po' di riprogettazione per renderla abbastanza pulita da integrarla.

Besu rimosse Astor insieme a Ropsten, Kiln e Shandong nella 23.1.0, integrata il 2023-01-02. Il suo changelog le definisce reti deprecate che ora richiedono un file di genesi fornito dall'utente ([Besu PR 4869](https://github.com/besu-eth/besu/pull/4869)). ECIP-1049 fu ritirato il 2022-05-20 senza arrivare sulla mainnet, e il registro ethereum-lists oggi assegna il chain ID 212 a una rete senza alcun legame ([eip155-212](https://github.com/ethereum-lists/chains/blob/master/_data/chains/eip155-212.json)).
