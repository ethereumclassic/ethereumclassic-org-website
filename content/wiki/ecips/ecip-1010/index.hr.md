---
title: Odgoda eksplozije bombe težine
summary: Zaustavila je bombu težine između blokova 3.000.000 i 5.000.000. Aktivirana je u forku Die Hard 2017-01-13, a poslije ju je zamijenilo potpuno uklanjanje.
aliases: [ECIP-1010]
translation: machine
---

ECIP-1010, čiji je autor [[igor-artamonov]], nastao je 2016-09-13. Zamrznuo je eksponencijalni član formule za težinu na vrijednosti koju je imao na bloku 3.000.000 (2^28) sve do bloka 5.000.000. Nakon toga bomba bi nastavila rasti, pomaknuta unatrag za 20 koraka od 100.000 blokova. Navedeni cilj bio je dati razvojnim programerima oko godinu dana da riješe monetarnu politiku, zaštitu od ponavljanja i druge izmjene prije nego što se kao posljednji korak ukloni bomba.

Izmjena je stupila na snagu u forku [[die-hard]] na bloku 3.000.000, 2017-01-13, zajedno sa zaštitom od ponavljanja EIP-155 i promjenom cijene opkoda EXP prema EIP-160. Bombu je na bloku 5.900.000 trajno uklonio [[ecip-1041]] u forku [[defuse-difficulty-bomb]].
