---
title: Agharta
summary: Nadogradnja ETC-a od 2020-01-12 u bloku 9.573.000 koja je dodala Constantinopleove opkodove CREATE2, EXTCODEHASH i bitovne pomake, bez izmjene SSTORE iz EIP-1283.
caption: Promjene iz Constantinoplea, uključujući CREATE2.
translation: machine
---

Agharta je na Ethereum Classic donijela EVM opkodove iz Ethereumove nadogradnje Constantinople. Aktivirana je u bloku 9.573.000 dana 2020-01-12, kako je određeno u [[ecip-1056]] autora meowsbitsa i Weija Tanga.

Omogućila je tri EIP-a. EIP-145 dodaje instrukcije za bitovni pomak, EIP-1014 dodaje opkod `CREATE2`, a EIP-1052 dodaje `EXTCODEHASH`. Uključila je i Ethereumovu izmjenu Petersburg, kojom je uklonjeno neto mjerenje gasa za `SSTORE` iz EIP-1283 nakon što je otkriven problem s ponovnim ulaskom (reentrancy).

Najprije su prešle testne mreže. [[morden|Morden Classic]] prešao je u bloku 5.000.381 dana 2019-11-13, Mordor u bloku 301.243 dana 2019-11-20, a Kotti u bloku 1.705.549 dana 2019-12-11.

Objava: [Agharta Hard Fork Upgrade](/blog/2020-01-11-agharta-hard-fork-upgrade/).
