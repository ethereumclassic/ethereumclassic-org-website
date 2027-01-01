---
title: Nadogradnje EVM-a i protokola Phoenix („Aztlán fix”)
summary: Odbijena zakrpa za Aztlán iz 2020. koja bi EIP-2200 zamijenila s EIP-1283 i EIP-1706 te dodala SELFBALANCE, uz aktivaciju zajedno s ECIP-1061 na mainnetu.
aliases: [ECIP-1078]
translation: machine
---

Bob Summerwill ([[bob-summerwill]]) napisao je ECIP-1078 2020-01-19, nakon što se pri Wei Tangovoj implementaciji prijedloga [[ecip-1061]] pokazalo da tekst za Aztlán ne odgovara onome što je dogovoreno na pozivu core developera 2019-11-27. Na bloku hard forka isključio bi EIP-2200, uključio EIP-1283 s EIP-1706 i dodao opkod SELFBALANCE iz [[ecip-1080]]. Predloženi blokovi bili su 976.231 na Mordoru, 2.208.203 na Kottiju i 10.500.839 na mainnetu, isti blok na mainnetu kao za Aztlán.

Na pozivu core developera 2020-02-05 raspravljalo se o njemu kao najvjerojatnijem rješenju. Nakon što su aktivacije na testnim mrežama otkrile neusklađenosti među klijentima, na pozivu 2020-02-26 odabran je novi hard fork, a ECIP-1078 odbijen je u korist Phoenixa ([[ecip-1088]]).
