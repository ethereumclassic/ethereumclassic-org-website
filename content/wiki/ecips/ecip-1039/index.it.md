---
title: Specifica per l'arrotondamento della politica monetaria
summary: Stabilisce come i client arrotondano le ricompense di blocco e uncle di ECIP-1017 dall'era 2 in poi, così che ogni client paghi lo stesso importo e la catena non si divida.
translation: machine
---

meowsbits di ETCDEV ha scritto ECIP-1039 nel novembre 2017, dopo che i team dei client avevano scoperto che il testo della politica monetaria di [[ecip-1017]] poteva essere letto in più modi ([issue 352 di go-ethereum](https://github.com/ethereumproject/go-ethereum/issues/352), [issue 6523 di Parity](https://github.com/paritytech/parity/issues/6523)).

Le regole arrotondano per difetto la ricompensa per blocco dell'era una sola volta, come `eraBlockReward * 4^era / 5^era`, invece di arrotondare dopo ogni era. Le ricompense per l'inclusione degli uncle sono 1/32 della ricompensa del vincitore già arrotondata, con un arrotondamento per ogni uncle. Il testo mostra che un arrotondamento iterativo darebbe un primo risultato diverso nell'era 22.

Si applica dall'era 2, iniziata al blocco 5,000,000 con l'aggiornamento [[gotham]] il 2017-12-11. Il suo stato è Final.
