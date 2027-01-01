---
title: MESS (Modified Exponential Subjective Scoring)
summary: MESS, pravilo Core-Getha iz 2020. zbog kojeg su se čvorovi nakon napada iz kolovoza 2020. opirali dubokim reorganizacijama. ECIP-1110 isključio ga je na bloku Spirala 2024.
aliases: [ECIP-1100, ECBP-1100, MESS]
translation: machine
---

Prijedlog MESS potekao je od meowsbits 2020-09-09, nakon napada od 51% iz kolovoza 2020. Temelji se na jednom načelu, koje se navodi u ECIP-u.

> Male reorganizacije su normalne i zdrave, a velike su sumnjive.

Čvor koji pokreće MESS uspoređuje predloženi segment lanca sa svojim prema ukupnoj težini i prema vremenu proteklom od njihova zajedničkog pretka. Što je konkurentski segment dulje bio skriven, to mu treba više dodatne težine da bi čvor prešao na njega. Reorganizacije kraće od otprilike deset minuta nisu pogođene. Riječ je o izmijenjenom obliku Exponential Subjective Scoringa Vitalika Buterina koji ne mijenja pravila konsenzusa, pa je podnesen kao ECBP i nije zahtijevao hard fork.

MESS je prikazan na testnoj mreži messnet, a zatim na Mordoru. [[core-geth]] ga je uključio za mainnet na bloku 11.380.000, koji je dosegnut 2020-10-11 ([[mess-on]]). Core-Geth bio je jedini klijent koji ga je implementirao. [[ecip-1110]] deaktivirao je MESS na bloku 19.250.000, u forku [[spiral]] u veljači 2024., a status ECIP-1100 promijenjen je u Replaced.
