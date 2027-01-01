---
title: Mreže
summary: Mainnet Ethereum Classica, testna mreža Mordor i testne mreže koje su im prethodile, s Chain ID-ovima i uputama za pokretanje vlastite privatne mreže za razvoj.
sections:
  - title: Aktivne mreže
  - title: Umirovljene testne mreže
translation: machine
---

Ethereum Classic ima jedan mainnet, s Chain ID-om 61, i jednu javnu testnu mrežu, [[mordor]], s Chain ID-om 63. Mordor koristi Etchash kao i mainnet i svaku nadogradnju dobiva prije mainneta, pa je to mjesto na kojem se ugovor može javno isprobati prije puštanja u rad. Njegova kovanica nema vrijednost, a dobiva se iz fauceta ili vlastitim rudarenjem naredbom `geth --mordor --mine` u Core-Gethu.

Za svakodnevni rad javna je testna mreža prespora. Privatni lanac na vašem računalu iskopa blok čim pošaljete transakciju, a može se odbaciti i ponovno pokrenuti za nekoliko sekundi. [[local-devnet]] pokazuje kako ga pokrenuti pomoću Core-Getha ili lokalnog simulatora, s istim EVM pravilima kao na mainnetu.

ETC održava svoj EVM usklađenim s Ethereumovim, osim nekoliko rubnih slučajeva, pa se ugovori koji rade na testnoj mreži Ethereuma jednako ponašaju i na ETC-u. Razlika se vidi ondje gdje neka Ethereumova nadogradnja još nije prihvaćena na ETC-u. Da biste takve slučajeve uhvatili, testirajte na Mordoru prije izdanja na mainnetu.

Prije Mordora istodobno je postojalo nekoliko testnih mreža ETC-a. Mordor je pokrenut 2019-10-04 kao zamjena za Morden, Kensington i Nazgul ([objava o pokretanju](/blog/2019-10-04-mordor-testnet-launch/)), a Kotti, mreža s dokazom autoriteta (proof-of-authority), radila je usporedno s njim do 2023.

Ako neki faucet ne radi, zatražite sredstva za testnu mrežu u sobi dev-general na [Discordu](/channels/) Ethereum Classica. [[chainlist|Chainlist]] dodaje Mordor u web3 novčanik zajedno s njegovim RPC krajnjim točkama i preglednikom blokova ([Mordor na Chainlistu](https://chainlist.org/chain/63)).
