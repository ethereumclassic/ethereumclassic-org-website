---
title: Testna mreža Astor
summary: Eksperimentalna testna mreža za Keccak-256 dokaz rada, izmjenu rudarenja predloženu u ECIP-1049, s chain ID-em 212 u Hyperledger Besuu od 2021. dok je Besu nije uklonio 2023.
translation: machine
---

Astor je bio testna mreža za rudarenje algoritmom Keccak-256 (SHA3) umjesto Ethasha, što je izmjena koju predlaže [[ecip-1049]]. [Objava o pokretanju Mordora](https://ethereumclassic.org/blog/2019-10-04-mordor-testnet-launch) navodi ga među ETC testnim mrežama iz 2019.

> Genesis 2019., SHA3 dokaz rada, bez podrške klijenata, eksperimentalna testna mreža

Hyperledger Besu dodao je 2021-03-14 konfiguraciju Astor s chain ID-em 212 i s ECIP-1049 aktivnim od genesis bloka ([Besu PR 2017](https://github.com/besu-eth/besu/pull/2017)). Jedan pull request za Keccak rudarenje u Core-Gethu sadržavao je konfiguraciju Astor s ID-em mreže i chain ID-em 212, a zatvoren je bez spajanja ([Core-Geth PR 369](https://github.com/etclabscore/core-geth/pull/369)). Bilješke s poziva core developera od 2022-02-23 ovako opisuju stanje radova.

> Podrška za Astor već je integrirana u Besu. Postoji pull request za core-Geth (i blokovi su uspješno izrudareni na Astoru), ali potrebne su neke preinake arhitekture kako bi bio dovoljno uredan za integraciju.

Besu je Astor uklonio zajedno s mrežama Ropsten, Kiln i Shandong u verziji 23.1.0, spojenoj 2023-01-02. Njegov zapisnik promjena naziva ih zastarjelim mrežama za koje korisnik sada mora sam dostaviti genesis datoteku ([Besu PR 4869](https://github.com/besu-eth/besu/pull/4869)). ECIP-1049 povučen je 2022-05-20 a da nije stigao na mainnet, a registar ethereum-lists sada chain ID 212 dodjeljuje nepovezanoj mreži ([eip155-212](https://github.com/ethereum-lists/chains/blob/master/_data/chains/eip155-212.json)).
