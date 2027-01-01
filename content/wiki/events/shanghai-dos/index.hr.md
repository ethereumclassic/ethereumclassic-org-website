---
title: Šangajski DoS napadi stižu do ETC-a
summary: Od 2016-09-22 spam transakcije koje su koristile prejeftine opkodove kao što je EXTCODESIZE usporavale su Ethereum, a zatim i ETC, sve dok im ETC nije promijenio cijenu svojim prvim hard forkom 2016-10-25.
caption: Spam na jeftinim opkodovima koči čvorove na oba lanca.
translation: machine
---

[[jeffrey-wilcke|Jeffrey Wilcke]] iz Ethereum Foundationa poručio je rudarima 2016-09-22 „Mreža je pod napadom”. Napadačke transakcije pozivale su opkod EXTCODESIZE oko 50.000 puta po bloku. Stajao je malo gasa, ali je čvorove tjerao da čitaju stanje s diska, pa je obrada nekih blokova dugo trajala ([Ethereum Foundation](https://blog.ethereum.org/2016/09/22/ethereum-network-currently-undergoing-dos-attack)). [[christian-seberino|Christian Seberino]] napisao je da su napadi počeli otprilike u vrijeme razvojne konferencije u Šangaju i trajali tjednima, koristeći prejeftine instrukcije kao što su EXTCODESIZE, EXTCODECOPY, BALANCE, SLOAD, CALL i SUICIDE, te da je naposljetku na isti način napadnut i ETC ([ethereumclassic.org](https://ethereumclassic.org/blog/2016-10-13-denial-of-service)).

[[arvicco|Arvicco]] je 2016-10-17 napisao da su obje mreže u proteklom tjednu postale „jedva upotrebljive”. Sinkronizacija se usporila i stala, valjane transakcije dugo su čekale na blok, a puni čvorovi Parityja i Getha su se rušili. Ispravci u klijentima mogli su „učiniti samo toliko”, pa je ETC-u trebao hard fork kako bi operacijama promijenio cijenu, dok je Ethereum za svoj, [[tangerine-whistle|Tangerine Whistle]], odabrao blok 2.463.000 ([ethereumclassic.org](https://ethereumclassic.org/blog/2016-10-17-gas-reprice-hard-fork)).

Fork ETC-a, [[gas-reprice|Gas Reprice]], aktiviran je na bloku 2.500.000, izrudarenom 2016-10-25 04:06 UTC ([Blockscout](https://etc.blockscout.com/block/2500000)). Blog projekta izvijestio je da nije došlo do razdvajanja mreže ([ethereumclassic.org](https://ethereumclassic.org/blog/2016-10-17-gas-reprice-hard-fork)).
