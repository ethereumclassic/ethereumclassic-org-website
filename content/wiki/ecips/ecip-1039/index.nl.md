---
title: Specificatie voor afronding in het monetair beleid
summary: Legt vast hoe clients de blok- en uncle-beloningen van ECIP-1017 vanaf Era 2 afronden, zodat elke client hetzelfde bedrag uitbetaalt en de keten niet splitst.
translation: machine
---

meowsbits van ETCDEV schreef ECIP-1039 in november 2017, nadat clientteams hadden ontdekt dat de tekst van het monetair beleid in [[ecip-1017]] op meer dan één manier kon worden gelezen ([go-ethereum issue 352](https://github.com/ethereumproject/go-ethereum/issues/352), [Parity issue 6523](https://github.com/paritytech/parity/issues/6523)).

Volgens de regels wordt de blokbeloning van een era één keer naar beneden afgerond, als `eraBlockReward * 4^era / 5^era`, in plaats van na elke era. Beloningen voor het opnemen van uncles zijn 1/32 van de al afgeronde beloning van de winnaar, afgerond per uncle. De tekst laat zien dat iteratief afronden voor het eerst in era 22 een verschil zou geven.

De regels gelden vanaf Era 2, die bij blok 5,000,000 begon met de [[gotham]]-upgrade op 2017-12-11. De status is Final.
