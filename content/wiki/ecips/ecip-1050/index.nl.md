---
title: Statuscodes
summary: De statuscodes van FISSION, een gedeelde set resultaatcodes van één byte voor smart contracts in de stijl van HTTP-statussen, Final als best practice voor ETC.
translation: machine
---

Brooklyn Zelenka en Boris Mann van FISSION schreven ECIP-1050 in december 2018. Contracten geven een statusbyte terug als eerste returnwaarde. De hoge nibble duidt een categorie aan (algemeen, toestemming, zoeken of matchen, onderhandeling, beschikbaarheid en andere) en de lage nibble een reden zoals mislukt, gelukt of in afwachting, zodat andere contracten zonder menselijke tussenkomst kunnen reageren en wallets vertaalde meldingen kunnen tonen.

De codes staan naast `revert` met een reden en vragen geen protocolwijziging. ECIP-1050 is een ECBP (best practice) en de status is Final.
