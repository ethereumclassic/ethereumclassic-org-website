---
title: Calibrare la durata delle epoche
summary: Etchash. Raddoppia la durata delle epoche di Ethash a 60,000 blocchi per rallentare la crescita del DAG, attivato nel fork Thanos al blocco 11,700,000.
translation: machine
---

Luke Williams (iquidus) ha scritto ECIP-1099 il 2020-09-10 in sostituzione di [[ecip-1043]]. Ethash fa crescere il suo DAG ogni 30,000 blocchi, e verso la fine del 2020 il DAG era vicino ai 4 GB, il che avrebbe presto escluso dalla rete le GPU da 4 GB. ECIP-1099 raddoppia la durata delle epoche a 60,000 blocchi mantenendo il vecchio calendario dei seed, riducendo la dimensione del DAG e dimezzandone il tasso di crescita. L'algoritmo modificato si chiama Etchash.

Si è attivato nell'hard fork [[thanos]] al blocco 11,700,000 (epoca 390) il 2020-11-28, e al blocco 2,520,000 su Mordor. Kotti, una testnet proof of authority, non richiedeva modifiche. Lo hanno implementato Core-Geth e Hyperledger Besu, e la libreria go-etchash di ETC Labs e open-etc-pool lo supportavano per il mining. L'ECIP è Final.
