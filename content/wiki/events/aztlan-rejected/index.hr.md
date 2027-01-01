---
title: Napuštena nadogradnja Aztlán
summary: Na pozivu temeljnih programera 2020-02-26 dogovoreno je da se Aztlán, njegov popravak Phoenix i zakrpa za testne mreže odbace nakon što su problemi s EIP-2200 pokvarili obje testne mreže, te da se Phoenix napiše iznova.
caption: Greške oko EIP-2200 potapaju Aztlán, a Phoenix kreće ispočetka.
translation: machine
---

Aztlán ([[ecip-1061]]) donio je ETC-u EIP-2200 bez EIP-1884 i aktiviran je na testnim mrežama [[mordor|Mordor]] i [[kotti|Kotti]]. Zatim su se popravci počeli gomilati. [[meowsbits]] je 2020-02-20 izložio slijed događaja. [[ecip-1078]] zamijenio je EIP-2200 s EIP-1283 i EIP-1706, Greg je smatrao da je EIP-2200 pogrešno implementiran u go-ethereumu, Multi-Gethu i Parityju, klijenti su zakrpani, a popravak bi „pokvario Kotti i Mordor”, pa je [[ecip-1086]] predložio iznimku za testne mreže ([meowsbits](https://gist.github.com/meowsbits/ddf54e7cb225e7f89b3ed0b7d92b8a37)).

> Dakle, sada nitko zapravo ne zna sa sigurnošću što je EIP2200 uopće trebao raditi

[[talha-cross]] je 2020-02-21 otvorio pull request za odbacivanje svih triju prijedloga „zbog zabrinutosti za sigurnost i stabilnost te da se krene s pisanjem prijedloga phoenix iznova” ([GitHub](https://github.com/ethereumclassic/ECIPs/pull/297)). Poziv je održan na Discordu u 13:00 UTC 2020-02-26 ([ethereumclassic.org](https://ethereumclassic.org/blog/2020-02-26-core-devs-call-phoenix-upgrade-from-scratch/)). Bilješke s poziva navode „opće slaganje oko odbacivanja aztlana (1061), popravka phoenix (1078) i popravka testnih mreža (1086)”, okvirni konsenzus o premještanju [[ecip-1088]] u zadnji poziv (last call) i to da se testne mreže „vraćaju na lanac agharta” ([GitHub](https://github.com/ethereumclassic/ECIPs/issues/298)). [[yaz-khoury]] je u 15:16 UTC spojio pull request za odbacivanje ([GitHub](https://github.com/ethereumclassic/ECIPs/pull/297)). Novi fork [[phoenix|Phoenix]] kasnije je određen za blok 10.500.839 na mainnetu ([GitHub](https://github.com/ethereumclassic/ECIPs/issues/298)).
