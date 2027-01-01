---
title: DAO soft fork predložen i napušten
summary: Geth 1.4.8 i Parity 1.2.0 omogućili su rudarima 2016-06-24 glasanje za soft fork koji zamrzava sredstva The DAO-a, a nakon što je 2016-06-28 otkrivena mana uskraćivanja usluge, glasanje je propalo na bloku 1.800.000.
aliases: [Soft fork DAO Wars]
caption: Rudari glasaju o zamrzavanju sredstava The DAO-a, pa odustaju zbog DoS mane.
translation: machine
---

Péter Szilágyi najavio je 2016-06-24 Geth 1.4.8 kodnog imena „DAO Wars” i rekao da Parity 1.2.0 ima sličan mehanizam. Rudari koji su pokrenuli Geth s `--dao-soft-fork` spuštali su ograničenje gasa po bloku „prema Pi milijuna”, a ostali su ga zadržavali na 4,7 milijuna. Ako bi odlučujući blok 1800000 imao ograničenje gasa od 4 milijuna ili manje, ažurirani bi klijenti blokirali DAO transakcije koje oslobađaju sredstva, za sve DAO-ove, a nekoliko računa s popisa dopuštenih moglo bi ih vratiti ([Ethereum Foundation](https://blog.ethereum.org/2016/06/24/dao-wars-youre-voice-soft-fork-dilemma)). Coinfox je citirao korisnika Reddita koji je rekao „Ne čini se mogućim da je ova stvar ispravno testirana” ([Coinfox](https://www.coinfox.info/news/5791-ethereum-launches-voting-on-the-dao-soft-fork-fix)).

Tjaden Hess, River Keefer i Emin Gün Sirer pokazali su 2016-06-28 mogućnost napada uskraćivanjem usluge. Uz fork bi transakcije koje diraju neki DAO „propale pri izvršavanju, ali se gas ne bi naplatio” ([Hacking, Distributed](https://hackingdistributed.com/2016/06/28/ethereum-soft-fork-dos-vector/)). Istoga je dana sigurnosno upozorenje Felixa Langea uputilo rudare da pokreću geth 1.4.7 ili 1.4.8 bez te zastavice ([Ethereum Foundation](https://blog.ethereum.org/2016/06/28/security-alert-dos-vulnerability-in-the-soft-fork)). Blok 1.800.000, izrudaren 2016-06-30 u 16:38 UTC, ima ograničenje gasa od 4.712.388, pa fork nije aktiviran ([Blockscout](https://etc.blockscout.com/block/1800000)).

Vremenska crta na ethereumclassic.org kaže da rudari „brzo odlučuju da ga NEĆE koristiti”, čime je kao preostala mogućnost ostao „kontroverzni hard fork” ([ethereumclassic.org](https://ethereumclassic.org/knowledge/history/)). To je postao [[dao-fork|DAO fork]].
