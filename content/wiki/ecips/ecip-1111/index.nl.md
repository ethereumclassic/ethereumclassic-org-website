---
title: Markt voor de base fee en omleiding ervan
summary: De kern-ECIP van Olympia. Die zou EIP-1559 en EIP-3198 op ETC activeren en de base fee bijschrijven op een vast kluisadres in plaats van die te verbranden.
translation: machine
---

[[cody-burns]] en [[chris-mercer]] maakten ECIP-1111 aan op 2025-07-04 als de eerste van de Olympia-ECIP's. Het ETC-blog stelde ze dezelfde dag open voor beoordeling door de community.

De ECIP neemt de feemarkt van EIP-1559 en de opcode BASEFEE (0x48) over uit de [[london]]-upgrade van Ethereum. Waar Ethereum de base fee verbrandt, schrijft ECIP-1111 die bij op een `SOVEREIGNTY_VAULT`-adres dat in de ketenconfiguratie van elke client staat, dus voor een wijziging van dat adres is een nieuwe hard fork nodig. De bijschrijving gebeurt binnen de state-overgang van elke transactie als een directe wijziging van het saldo, en er draait geen contractcode. De blokbeloningen onder [[ecip-1017]] en de fooien (priority fees) voor miners blijven ongewijzigd.

De base fee begint op 1 gwei op het forkblok, en daarnaast geldt op elk volgend blok een vaste ondergrens van 1 gwei. Het kluisaccount zelf is gespecificeerd in [[ecip-1112]]. Alternatieven die de base fee naar miners leiden zijn [[ecip-1116]] en [[ecip-1120]]. De activeringsblokken voor Mordor en mainnet zijn TBD, en de ECIP is een Draft.
