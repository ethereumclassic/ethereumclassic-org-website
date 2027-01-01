---
title: Phoenix, upgrades van EVM en protocol ("Aztlán-fix")
summary: Afgewezen patch uit 2020 op Aztlán die EIP-2200 zou vervangen door EIP-1283 met EIP-1706 en SELFBALANCE zou toevoegen, samen met ECIP-1061 te activeren op mainnet.
translation: machine
---

Bob Summerwill ([[bob-summerwill]]) schreef ECIP-1078 op 2020-01-19, nadat bij de implementatie van [[ecip-1061]] door Wei Tang was gebleken dat de tekst van Aztlán niet overeenkwam met wat de core developers call van 2019-11-27 had afgesproken. Op het blok van de hard fork zou de ECIP EIP-2200 uitschakelen, EIP-1283 met EIP-1706 inschakelen en de opcode SELFBALANCE uit [[ecip-1080]] toevoegen. De voorgestelde blokken waren 976,231 op Mordor, 2,208,203 op Kotti en 10,500,839 op mainnet, hetzelfde mainnetblok als Aztlán.

Een core developers call op 2020-02-05 besprak de ECIP als de waarschijnlijkste oplossing. Nadat activeringen op testnets inconsistenties tussen clients aan het licht hadden gebracht, koos de call van 2020-02-26 in plaats daarvan voor een nieuwe hard fork, en ECIP-1078 werd afgewezen ten gunste van Phoenix ([[ecip-1088]]).
