---
title: MESS se uključuje
summary: Čvorovi Core-Geth na mainnetu ETC-a na bloku 11.380.000 počinju primjenjivati MESS (ECBP-1100), pravilo klijenta koje se nakon napada iz kolovoza 2020. odupire dubokim reorganizacijama lanca.
caption: Nakon 2020. klijenti se odupiru dubokim reorganizacijama.
translation: machine
---

MESS (Modified Exponential Subjective Scoring) opisan je u prijedlogu [[ecip-1100]], nastalom 2020-09-09. Riječ je o pravilu na strani klijenta, a ne o hard forku. Čvor od konkurentskog segmenta lanca traži veću ukupnu težinu od vlastite, u omjeru koji raste s vremenom proteklim od zajedničkog pretka, od otprilike 1 za kratke mini forkove do 31 puta za segmente stare oko sedam sati. Odbijeni blokovi čuvaju se kao bočni lanac, pa teži lanac i dalje može kasnije prevagnuti.

[[core-geth]] ga je uključio na bloku 11.380.000, izrudarenom 2020-10-11 06:42 UTC, nakon testiranja na Mordoru od bloka 2.380.000. Pravilo je uslijedilo nakon triju napada od 51% iz kolovoza 2020. ([[attack-2020-08-a]], [[attack-2020-08-b]], [[attack-2020-08-c]]).

Prijedlog [[ecip-1110]] prema zadanim je postavkama isključio MESS na bloku 19.250.000, istom bloku na kojem je 2024. aktivirana nadogradnja [[spiral]].
