---
title: Česta pitanja za rudare
summary: Česta pitanja za one koji žele rudariti blockchain Ethereum Classic s dokazom rada.
translation: machine
---

> Ne nalazite odgovor na svoje pitanje? Pitajte na [discord](/channels/) poslužitelju zajednice ETC-a. Posebno bi vam mogao biti zanimljiv kanal `#trading` na ETC Discordu.

Rudarite li ili želite naučiti kako rudariti ETC? Ova je stranica za vas.

## Kakav hardver trebam za rudarenje ETC-a? {#what-hardware-do-i-need-to-mine-etc}

Dvije glavne kategorije hardvera za rudarenje Ethereum Classica su GPU-ovi i ASIC-i, a unutar svake postoji mnogo mogućnosti. Kratak vodič o tome kako odabrati pronaći ćete u odjeljku [hardver za rudarenje](/mining-hardware-guide/).

## Koji softver mogu koristiti za rudarenje ETC-a? {#what-software-can-i-use-to-mine-etc}

Ovisno o operacijskom sustavu, dostupno je nekoliko mogućnosti. Pogledajte [softver za rudarenje](/mining-software/) i pronađite prave alate za sebe. Videovodiče možete naći i na internetu pretraživanjem „How to mine Ethereum Classic”.

## Prije sam rudario ETH. Što trebam učiniti da prijeđem na ETC? {#switching-from-mining-eth}

Ethereum je prestao s rudarenjem dokazom rada s Mergeom 2022-09-15. ETC koristi Etchash, inačicu Ethasha s udvostručenom duljinom epohe (ECIP-1099, aktivan od bloka 11,700,000), pa isti GPU-ovi i ASIC-i rade, a prelazak znači samo usmjeriti rudarski softver na pool koji podržava ETC.

## Što je rudarski pool? {#what-is-a-mining-pool}

Budući da Ethereum Classic ima velik hashrate, malo je vjerojatno da će mali samostalni rudar imati sreće iskopati blok sam. Zato se samostalni rudari, osim ako nemaju veliku rudarsku operaciju, obično pridružuju rudarskom poolu kako bi dobivali manje, ali redovitije nagrade, razmjerne hashrateu koji pridonose.

## Koji rudarski poolovi podržavaju ETC? {#which-mining-pools-support-etc}

Popis poolova koji podržavaju Ethereum Classic pronaći ćete u odjeljku [rudarski poolovi](/mining-pools/), a podatke o veličini tih poolova u odjeljku [nadzor mreže](/network-monitors/).

## Koji je rudarski pool najbolji? {#which-mining-pool-is-best}

Tražite pool s niskim naknadama koji je dovoljno velik da prilično redovito pronalazi blokove. Ne morate se nužno pridružiti najvećem poolu, jer raspodjela hashratea među različitim poolovima pomaže da Ethereum Classic ostane decentraliziran.

## Isplati li se rudariti ETC? {#is-it-profitable-to-mine-etc}

Većina hashratea ETC-a danas dolazi od Etchash ASIC-a, koji rudare mnogo učinkovitije od GPU-ova. Isplati li se rudarenje ovisi o učinkovitosti i opsegu vašeg hardvera, a ponajviše o tome koliko plaćate struju.

Neki korisnici odluče rudariti i uz gubitak, jer tako dolaze do „svježeg” ETC-a za transakcije bez ikakvog podrijetla.

::see-also{ids="is-etchash-asic-resistant ecip-1099"}

## Koji algoritam rudarenja koristi Ethereum Classic? {#which-mining-algorithm}

Ethereum Classic koristi algoritam rudarenja [Etchash](https://github.com/eth-classic/etchash), inačicu Ethereumova Ethasha koja udvostručuje duljinu epohe pa DAG raste upola sporije ([ECIP-1099](https://ecips.ethereumclassic.org/ECIPs/ecip-1099), aktivan od nadogradnje Thanos na bloku 11,700,000, 2020-11-28). Hardver kojim se rudario ETH prije Mergea može rudariti i ETC.

## Kolika je nagrada za blok na Ethereum Classicu? {#what-is-the-block-reward}

Glavni izvor prihoda rudara je fiksna osnovna nagrada utvrđena u ECIP-1017. Svakih 5 milijuna blokova nagrada pada za 20%, slično Bitcoinovu prepolovljenju, a od bloka 25,000,001, 2026-07-22, iznosi 1.6384 ETC po bloku.

Postoje i 3 dodatna izvora prihoda koje rudari trebaju uzeti u obzir pri izračunu isplativosti, a uglavnom ovise o korištenju mreže:

- Naknade za transakcije
- Stopa ujaka (uncle rate)
- MEV (Miner Extractable Value)

## Je li algoritam rudarenja Ethereum Classica otporan na ASIC-e? {#is-etchash-asic-resistant}

Ethash je izvorno zamišljen kao memorijski zahtjevan, s ciljem da upotreba ASIC-a (poput onih napravljenih za Bitcoinov algoritam SHA256) ne bude isplativa.

S vremenom se uvidjelo da [otpornost na ASIC-e ne postoji](https://bobsummerwill.com/2020/02/02/asic-resistance-is-a-myth/). Svaki algoritam rudarenja, ako je isplativ, na kraju potakne dizajnere čipova da smisle optimizacije baš za taj algoritam, što se dogodilo i s Ethashom (a naslijedio je i Etchash).

Etchash ASIC-e danas prodaje nekoliko proizvođača. [[bitmain|Bitmainova]] serija Antminer E9 pojavila se u prodaji u srpnju 2022., a [[jasminer|Jasminer]] proizvodi serije X4 i X16. Za isti hashrate troše manje struje od GPU-a.

::see-also{ids="ecip-1099 is-it-profitable-to-mine-etc"}

## Koliki postotak nagrade za blok na ETC-u ide rudarima? {#how-much-reward-goes-to-miners}

100%. Za razliku od mnogih drugih projekata, kod kojih dio nagrade za blok odlazi u centralizirani sustav riznice, ETC u tome ostaje potpuno neutralan. Zajednica ETC-a 2021. je odbacila jedan takav [prijedlog riznice](https://etccooperative.org/posts/2021-09-20-withdraws-support-for-ecip-1098).

::see-also{ids="ecip-1098 ecip-1017"}

## Prelazi li Ethereum Classic sa svojim algoritmom rudarenja na SHA3? {#is-etc-switching-to-sha3}

Ne. ECIP-1049, prijedlog iz 2019. da se algoritam rudarenja ETC-a promijeni u Keccak-256 (SHA3), povučen je.

Prije nego što je Ethereum prešao na dokaz uloga, vodila se rasprava o prelasku ETC-a na SHA3, djelomično radi obrane od „Poplave” (The Flood) latentnog hashratea kojim bi se nakon Mergea mogao izvesti napad od 51% na lanac.

Nakon Mergea ETC nije napadnut, nego je postao „vrhunski grabežljivac” obitelji algoritama rudarenja Ethash, zbog čega je napad od 51% na njega znatno teži. Prelazak na potpuno novi algoritam SHA3 žrtvovao bi taj sigurni položaj, pa se o njemu više aktivno ne raspravlja.

::see-also{ids="ecip-1049"}

## Hoće li ETC u budućnosti prijeći na dokaz uloga? {#will-etc-switch-to-proof-of-stake}

Iako je svaka promjena Ethereum Classica tehnički *moguća*, prelazak na dokaz uloga praktički je neodrživ, jer se oblikovao konsenzus da je dokaz rada nadmoćniji u pogledu otpornosti na cenzuru. Svaki prijedlog da se na Ethereum Classic uvede dokaz uloga isprva bi bio ismijan, a kad bi bio nametnut u kod klijenta, izazvao bi razdvajanje lanca i nastala bi dva lanca. Što god se dogodilo, postojat će inačica Ethereum Classica koja je ostala na dokazu rada, pa su pokušaji uvođenja PoS-a uglavnom uzaludni.

Više pročitajte u odjeljku [Dokaz rada](/why-proof-of-work/).

## Što je ujak (uncle)? {#what-is-an-uncle}

Više rudara natječe se tko će dodati blok u blockchain. Neizbježno neki rudari izgube to natjecanje. Blockchain upućuje na izgubljene blokove kako bi bio sigurniji. Ti izgubljeni blokovi koji pridonose sigurnosti blockchaina zovu se _ujaci_ (uncles). Naziv dolazi od toga što blokovi imaju prethodne blokove _roditelje_. Izgubljeni blokovi nisu roditelji, ali su ipak u srodstvu s roditeljima. Zato su poput ujaka.

- [All About Ethereum - Uncles](https://youtu.be/iIhxtuIhT_g)
