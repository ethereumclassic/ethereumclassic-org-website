---
title: Testna mreža Morden Classic
aliases: [Morden, Morden Classic]
summary: Izvorna Ethereumova testna mreža s dokazom rada iz 2015., koja je na strani Classica nastavila raditi kao Morden Classic i izgubila podršku zajednice s nadogradnjom Phoenix 2020.
translation: machine
---

Morden je bio testna mreža s dokazom rada koja je pokrenuta zajedno s Ethereumom 2015. i rudarila se Ethashom. [Objava o pokretanju Mordora](https://ethereumclassic.org/blog/2019-10-04-mordor-testnet-launch) ukratko bilježi njegovu povijest.

> Genesis 2015. s Ethereumom, Ethash dokaz rada, 2016. problemi s početnim nonceom `2**20`, 2017. Ethereum Foundation ga napušta, 2017. Morden Classic

Nakon što ga je Ethereum Foundation napustio, klijenti Ethereum Classica održavali su ga pod imenom Morden Classic, s chain ID-em 62, ID-em mreže 2 i kovanicom Morden Ether (TETC) ([ethereum-lists](https://github.com/ethereum-lists/chains/blob/master/_data/chains/eip155-62.json)). Geth Classic pokretao ga je naredbom `geth --testnet`, a Parity Ethereum naredbom `parity --chain morden`. Multi-Geth ga nikada nije podržavao ([eth-classic/morden](https://github.com/eth-classic/morden)).

Nadogradnje ETC-a izvodile su se na Mordenu prije mainneta. [[atlantis]] je aktiviran u bloku 4.729.274 u srpnju 2019. ([ECIP-1054](https://ecips.ethereumclassic.org/ECIPs/ecip-1054)), a [[agharta]] u bloku 5.000.381 dana 2019-11-13 ([ECIP-1056](https://ecips.ethereumclassic.org/ECIPs/ecip-1056)).

[[mordor]], pokrenuta 2019-10-04, trebala ga je zamijeniti. Zatim je [[ecip-1088]], nadogradnja [[phoenix]], ukinuo podršku.

> Zajednica više neće podržavati ni klijent Geth Classic ni testnu mrežu Morden i oni neće primiti nadogradnje _Phoenix_.

U listopadu 2021. objavljena su dva bootnodea za svakoga tko želi arhivirati lanac. README navodi OpenEthereum v3.2.6, Parity Ethereum v2.7.2 i Classic Geth v6.1.12 kao klijente koji još poznaju njegovu posljednju konfiguraciju te napominje da početni nonce različit od nule sprječava Geth, Multi-Geth i Core-Geth da ga sinkroniziraju ([eth-classic/morden](https://github.com/eth-classic/morden)).
