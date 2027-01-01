---
title: Guida all'hardware per il mining
summary: L'hardware per minare ETC con Etchash, la variante di Ethash di ECIP-1099, tra memoria delle GPU e DAG, e gli ASIC che supportano Etchash.
translation: machine
---

Ethereum Classic si mina con lo stesso hardware e lo stesso software che minavano Ethereum fino al suo passaggio alla Proof of Stake il 2022-09-15. Per iniziare, puntali verso un [mining pool](/mining-pools/) che supporta Ethereum Classic.

## Etchash

L'algoritmo di mining di Ethereum Classic è l'Ethash di Ethereum con una piccola modifica. Alla fine del 2020, con l'[aggiornamento Thanos](/blog/2020-11-27-thanos-hard-fork-upgrade/), ETC ha adottato [ECIP-1099](https://ecips.ethereumclassic.org/ECIPs/ecip-1099), che ha trasformato Ethash in quello che è diventato noto come Etchash.

Il DAG è l'insieme di dati che un miner tiene in memoria, e cresce insieme alla catena. Nel 2020 il DAG di Ethereum ha superato i 4 GB e le GPU con 4 GB di memoria non potevano più minare ETH. Ethereum Classic ha introdotto la modifica perché quelle schede potessero continuare a minare ETC ancora per alcuni anni.

## Requisiti hardware

Ci sono due tipi principali di hardware con cui si può minare Ethereum Classic in modo redditizio.

### GPU

Le schede grafiche migliori per minare Ethereum Classic sono quelle che consumano meno energia a parità di hashrate. Una scheda ha anche bisogno di più memoria di quanta ne occupi il DAG, che il 2026-10-27 era di 4,34 GB, quindi le schede da 4 GB non funzionano più. Prima di scegliere una GPU, cerca recensioni sul mining di Etchash. Puoi cercare online "Best GPUs for mining Ethereum Classic in [anno corrente]" per avere suggerimenti, e visitare [[whattomine|WhatToMine]] ([elenco delle monete per GPU](https://whattomine.com/coins?e4g=true)) per maggiori informazioni.

### ASIC

Gli ASIC (Application Specific Integrated Circuits, circuiti integrati per applicazioni specifiche) sono chip prodotti apposta e progettati, come dice il nome, per minare un solo algoritmo specifico. All'inizio, per i requisiti di memoria elevati del DAG, Ethash era piuttosto resistente agli ASIC, ma col tempo, come per tutti gli algoritmi redditizi, c'era un forte incentivo a costruire ASIC per Ethash, che sono poi arrivati sul mercato.

Esiste una gamma di miner ASIC per Ethereum Classic, che puoi trovare cercando online "Ethash ASIC Miners". Controlla nelle specifiche del produttore il supporto a Etchash.

## Supporto

Per altro aiuto e consiglio da parte di altri miner della comunità ETC, puoi scrivere nel canale #mining su [Discord](/channels/).

## Dimensione del DAG nel 2026

[[ecip-1099]] ha raddoppiato la durata dell'epoca da 30,000 a 60,000 blocchi al blocco 11,700,000 con l'aggiornamento [[thanos]], dimezzando il DAG e rallentandone la crescita. La proposta prevedeva che le schede da 4 GB potessero continuare a minare per altri tre anni. Il 2026-10-27 [minerstat](https://minerstat.com/dag-size-calculator) indicava un DAG di Etchash di 4,34 GB all'epoca 427. La sua stima per il superamento dei 6 GB da parte del DAG è il 2032-04-09.
