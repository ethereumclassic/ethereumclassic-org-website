---
title: Cambiare l'algoritmo Proof of Work di ETC in Keccak256
summary: Proponeva di sostituire la Proof of Work Etchash di ETC con Keccak-256 senza DAG. Discussa dal 2019, è stata ritirata il 2022-05-20 senza consenso.
translation: machine
---

Alexander Tsankov ha aperto ECIP-1049 nel gennaio 2019, dopo gli attacchi del 51% di quel mese. Bob Summerwill è indicato come coautore. La proposta sostituirebbe Ethash, poi Etchash, con Keccak-256 senza DAG. Il testo sostiene che un algoritmo separato creerebbe una base di mining dedicata a ETC, che sarebbe più difficile portare hashrate noleggiato da Ethereum e che i contratti potrebbero verificare gli header dei blocchi con il `keccak256` di cui già dispongono.

La proposta ha suscitato anni di dibattito, compresa una [Core Devs Call del 2022-02-23](https://ethereumclassic.org/blog/2022-02-23-core-devs-call-22-ecip-1049-call-results). Bob Summerwill l'ha ritirata con la [PR 486](https://github.com/ethereumclassic/ECIPs/pull/486), unita il 2022-05-20, citando l'assenza di lavoro attivo, la mancanza di un consenso chiaro e la finestra ormai persa prima del passaggio di Ethereum alla Proof of Stake. [[ecip-1095]], una variante del 2020 con SHA3-256 standard, indica ECIP-1049 come la proposta che la sostituisce.
