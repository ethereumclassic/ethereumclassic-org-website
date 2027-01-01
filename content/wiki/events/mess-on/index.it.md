---
title: MESS si attiva
summary: I nodi Core-Geth sulla mainnet di ETC iniziano ad applicare MESS (ECBP-1100) al blocco 11,380,000, una regola dei client che resiste alle riorganizzazioni profonde dopo gli attacchi di agosto 2020.
caption: I client resistono alle riorganizzazioni profonde dopo il 2020.
translation: machine
---

MESS (Modified Exponential Subjective Scoring) è specificato in [[ecip-1100]], creato il 2020-09-09. È una regola lato client, non un hard fork. Un nodo chiede a un segmento di catena concorrente più difficoltà totale della propria, secondo un rapporto che cresce con il tempo trascorso dall'antenato comune, da circa 1 per i mini-fork brevi fino a 31 volte per i segmenti vecchi di circa sette ore. I blocchi respinti vengono tenuti come catena laterale, così una catena più pesante può ancora vincere in seguito.

[[core-geth]] lo ha attivato al blocco 11,380,000, minato il 2020-10-11 alle 06:42 UTC, dopo i test su Mordor dal blocco 2,380,000. La regola è arrivata dopo i tre attacchi del 51% di agosto 2020 ([[attack-2020-08-a]], [[attack-2020-08-b]], [[attack-2020-08-c]]).

[[ecip-1110]] ha disattivato MESS per impostazione predefinita al blocco 19,250,000, lo stesso blocco dell'aggiornamento [[spiral]] del 2024.
