---
title: Česta pitanja za korisnike
summary: Česta pitanja za one koji traže pomoć u svakodnevnom korištenju Ethereum Classica.
translation: machine
---

> Ne nalazite odgovor na svoje pitanje? Pitajte na [discord](/channels/) poslužitelju zajednice ETC-a.

Ako želite slati i primati ETC, koristiti neku od aplikacija postavljenih na Ethereum Classic ili vas brine kako ga sigurno koristiti, ova je stranica za vas.

## Mogu li koristiti Ethereum Classic (ETC) na isti način kao Ethereum (ETH)? {#can-i-use-etc-like-eth}

Da, za krajnjeg korisnika Ethereum Classic radi gotovo potpuno jednako kao Ethereum. Samo provjerite podržava li novčanik, aplikacija, mjenjačnica ili druga usluga koju koristite Classic.

Budući da je tehnološki vrlo sličan Ethereumu, Ethereum Classic dijeli s njim velik dio korisničkih vodiča, tutorijala i uputa koji vrijede za oba lanca, pa toplo preporučujemo [vodiče zajednice na Ethereum.org](https://ethereum.org/en/learn/).

MetaMask možete koristiti i s Ethereum Classicom.

## Kako koristiti ETC s MetaMaskom? {#how-do-i-use-etc-with-metamask}

Ethereum Classic možete dodati u MetaMask putem stranice [ChainList.org](https://chainlist.org/chain/61). Ako želite ručno podesiti MetaMask da koristi vlastiti RPC čvor Ethereum Classica, pogledajte vodič za [MetaMask](/using-metamask-with-etc/).

## Zašto ne vidim svoj ETC kad koristim hardverski novčanik s MetaMaskom? {#hardware-wallet-etc-missing-in-metamask}

MetaMask ima [poznat problem](https://github.com/MetaMask/metamask-extension/issues/16272), otvoren od 2022-10-25, zbog kojeg ne prepoznaje ETC stvoren u Ledger Liveu (i nekim drugim hardverskim novčanicima). To možete zaobići tako da ETC iz Ledger Livea pošaljete u MetaMask novčanik koji ste postavili s istim uređajem.

## Slučajno sam poslao ETC na svoju ETH adresu, kako ga mogu vratiti? {#recover-etc-sent-to-an-eth-address}

Prvi korak: ne brinite. Ako ste ga poslali na račun koji kontrolirate ili ste ga sami generirali, sredstva vjerojatno možete vratiti.

Ovisno o softveru ili mjenjačnici koju koristite, postoje razni načini oporavka, pa ih ovdje ne možemo sve navesti. Potražite na internetu „[naziv usluge] recover lost ETC”. Možda ćete se morati obratiti podršci usluge koju koristite.

Na primjer, [Ledger Wallet](https://support.ledger.com/hc/en-us/articles/360019363320-Eth-recovery-).

## Zašto mi transakcija u MetaMasku ne uspijeva? {#why-is-my-metamask-transaction-failing}

Kako se transakcije ne bi stvarale više puta, svaka transakcija na Ethereum Classicu sadrži broj zvan nonce, koji se povećava svaki put kad pošaljete transakciju.

Ponekad, osobito ako pošaljete transakciju s niskom naknadom za gas, transakcija može zapeti u mempoolu. MetaMask tada može postaviti pogrešan nonce za transakcije koje slijede.

MetaMask možete natjerati da koristi ispravan nonce tako da na [Blockscoutu](https://etc.blockscout.com/) provjerite nonce svoje posljednje uspješne transakcije, povećate ga za 1 i [ručno postavite nonce u MetaMasku](https://support.metamask.io/configure/transactions/how-to-customize-a-transaction-nonce/). Polje za vlastiti nonce zadano je isključeno, a na stranici MetaMaska piše kako ga uključiti.

## Kako mogu pregledati svoje transakcije na Ethereum Classicu? {#how-to-view-my-transactions}

Najpopularniji preglednik Ethereum Classica s najviše mogućnosti je [Blockscout](https://etc.blockscout.com/), ali u odjeljku [preglednici blokova](/explorers/) dostupno je i nekoliko alternativa.

::see-also{ids="blockscout"}

## Kako mogu nabaviti ETC? {#how-can-i-get-etc}

Ethereum Classic nalazi se na gotovo svakoj većoj kriptovalutnoj [mjenjačnici](/exchanges/), gdje ETC možete kupiti fiat valutom ili ga zamijeniti za druge kriptovalute.

Ako imate razmjerno modernu grafičku karticu, možete ga i sami [rudariti](/mining/).

## Koji novčanik preporučujete za Ethereum Classic? {#which-wallet-to-use}

Ovisno o namjeni, dostupno je mnogo različitih vrsta novčanika. Više informacija pronaći ćete u odjeljku [novčanici](/wallets/).

## Koje aplikacije rade na mreži Ethereum Classic? {#what-apps-run-on-etc}

Sve od centraliziranih mjenjačnica, DEX-ova, DeFi-ja i NFT-ova do mostova među lancima i još mnogo toga. Više saznajte u odjeljku [usluge](/services/).

## Ima li Ethereum Classic DeFi? {#does-ethereum-classic-have-defi}

Da. Na Ethereum Classicu postoji malen, ali rastući ekosustav decentraliziranih financija, a novosti pratite u kategoriji aplikacija [financije](/apps/).

## Mogu li stakati svoj ETC? {#can-i-stake-my-etc}

Ne, barem ne onako kako biste to radili na blockchainu s dokazom uloga (Proof of Stake). ETC je blockchain s dokazom rada (Proof of Work), pa mrežu možete osiguravati samo rudarenjem, a ne stakanjem.

Možda postoje [protokoli za pozajmljivanje](/apps/) koji vam omogućuju da posudite svoj ETC uz prinos, ali oni nisu dio samog protokola Ethereum Classica i nose rizik druge ugovorne strane.

## Čuo sam da je Ethereum Classic pretrpio napad od 51%. Je li siguran za korištenje? {#is-etc-safe-after-51-attacks}

Godine 2020. Ethereum Classic imao je povijesno vrlo nizak hashrate, što je dovelo do niza napada od 51%. Vjeruje se da su napadači unajmili hashrate i napadima dvostruke potrošnje ciljali mjenjačnice, koje su ukupno izgubile oko 10 milijuna dolara u ETC-u.

Kao odgovor, klijenti Ethereum Classica i širi ekosustav uveli su niz protumjera, poput duljeg vremena potvrde na mjenjačnicama, ECIP-1099 i MESS-a. Otkako su te protumjere na snazi, novih napada od 51% nije bilo.

Osim toga, otkako je Ethereum 2022. prešao na dokaz uloga, ETC je postao najveći lanac koji se može rudariti GPU-ovima, a njegov hashrate porastao je 50 do 100 puta od posljednjeg napada od 51%. Zbog toga je krajnje nevjerojatno da postoji dovoljno hashratea za najam kojim bi se izveo novi napad od 51%, a i kad bi postojao, takav bi napad bio pretjerano skup, bez ikakvog jamstva uspjeha.

Kao i kod svih blockchaina s dokazom rada, mogućnost napada od 51% nužan je dio dizajna protokola. Što dulje Ethereum Classic ne bude napadnut na ovaj način, dionici mogu biti sve sigurniji da su napadi od 51% stvar prošlosti.

U svakom slučaju, napadačima od 51% financijski se ne isplati ciljati male vlasnike, a vaš ETC ne mogu „ukrasti”. Obično ciljaju mjenjačnice dvostrukom potrošnjom isplata. Mjenjačnice su dosad mogle podnijeti te razmjerno male napade i uvele su opisane protumjere.

MESS više nije zadano aktivan. [[ecip-1110]] ga je isključio u Core-Gethu nadogradnjom [[spiral]], na bloku 19,250,000, 2024-02-05.

::see-also{ids="attack-2020-08-a attack-2020-08-b attack-2020-08-c ecip-1100 ecip-1110 how-many-confirmations"}

## Zašto polog ETC-a traje tako dugo? {#how-many-confirmations}

Nakon napada od 51% 2020. godine neke su mjenjačnice postavile duga vremena pologa za Ethereum Classic, a Coinbase je 2020-08-08 produljio vrijeme potvrde za ETC na otprilike dva tjedna. Dugo čekanje štiti mjenjačnicu od dvostruke potrošnje, ali korisnici dulje čekaju da im se polozi pripišu.

Od tih je napada hashrate ETC-a porastao 50 do 100 puta, što mjenjačnicama daje prostora da traže manje potvrda.

::see-also{ids="attack-2020-08-a attack-2020-08-b attack-2020-08-c is-etc-safe-after-51-attacks"}

## Što je blockchain? {#what-is-a-blockchain}

Blockchain je posebna vrsta distribuirane baze podataka. Njegova najvažnija osobina je da ga nitko ne kontrolira! Ne postoji nitko kome svi moraju vjerovati da njime upravlja. Zato se za blockchaine kaže da ne zahtijevaju povjerenje. Korisnici šalju zadatke u _transakcijama_, koje se grupiraju u _blokove_, a blokovi se povezuju u _lance_.

- [How does a blockchain work - Simply Explained](https://youtu.be/SSo_EIwHSd4)
- [Blockchain In 7 Minutes](https://youtu.be/yubzJw0uiE4)
- [Blockchain Technology for Dummies - Blockchain Explained Simply](https://youtu.be/2yJqjTiwpxM)
- [Blockchain Explained](https://youtu.be/QphJEO9ZX6s)

## Što je ether? {#what-is-ether}

Ether je izvorna kriptovaluta Ethereum Classica, kojom se na mjenjačnicama trguje pod oznakom ETC. Novi ether nastaje kao nagrada rudarima, koji provjeravaju transakcije i izračune što se izvršavaju na EVM-u Ethereum Classica.

Ether i ETC označavaju izvornu kriptovalutu kojom se plaćaju zadaci poput postavljanja novih pametnih ugovora.
[What is Ether and Ethereum?](https://youtu.be/fjnovGRQrRE)

## Što je gas? {#what-is-gas}

Gas je jedinica kojom se mjeri računalni rad koji treba transakciji, primjerice za postavljanje pametnog ugovora. Svaka transakcija plaća svoj gas u ETC-u, što odvraća od spama i raspodjeljuje resurse mreže.

- [Ethereum Gas Explained](https://youtu.be/hQ78FVSv-vs)
- [Ether vs Gas difference | Programmer explains](https://youtu.be/cZ0rYWJzeow)
- [Gas Price and Transaction Nonce](https://mirror.xyz/0x4B0728B9B1E45583bFb8bD738C9C6c8906f2841d/gYK5HwZjAHZuoZXb5FcwcKbGedfX7MbCNt7Dei6oyeM)
