---
title: Specifikacija zaokruživanja u monetarnoj politici
summary: Utvrđuje kako klijenti od Ere 2 nadalje zaokružuju nagrade za blok i uncle blokove prema ECIP-1017, tako da svaki klijent isplaćuje isti iznos i lanac se ne razdvaja.
aliases: [ECIP-1039]
translation: machine
---

ECIP-1039 potječe iz studenoga 2017. iz pera meowsbits iz tima ETCDEV, nakon što su timovi klijenata utvrdili da se tekst monetarne politike [[ecip-1017]] može čitati na više načina ([go-ethereum issue 352](https://github.com/ethereumproject/go-ethereum/issues/352), [Parity issue 6523](https://github.com/paritytech/parity/issues/6523)).

Pravila zaokružuju nagradu za blok u eri prema dolje samo jednom, kao `eraBlockReward * 4^era / 5^era`, umjesto da zaokružuju nakon svake ere. Nagrade za uključivanje uncle blokova iznose 1/32 već zaokružene nagrade pobjednika i zaokružuju se za svaki uncle blok zasebno. Tekst pokazuje da bi se iterativno zaokruživanje prvi put razlikovalo u eri 22.

Primjenjuje se od Ere 2, koja je počela na bloku 5.000.000 nadogradnjom [[gotham]] 2017-12-11. Status prijedloga je Final.
