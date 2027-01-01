---
title: Okvir upravljanja za Olympia DAO
summary: Nacrt okvira upravljanja za Olympia DAO s Governorom, modulom za glasanje i vremenskom bravom, koji bi bili jedini put do trošenja sredstava iz riznice Olympia.
aliases: [ECIP-1113, ECBP-1113]
translation: machine
---

[[cody-burns]] i [[chris-mercer]] izradili su ECIP-1113 2025-07-04. Određuje modularni Governor, modul za glasanje, vremensku bravu i izvršitelj po uzoru na OpenZeppelinove ugovore Governor i Timelock. Zajedno čine jedinog pozivatelja koji smije koristiti sučelje za povlačenje sredstava riznice iz [[ecip-1112]].

Olympia DAO pokreće se bez tokena za upravljanje. Izmjene modela glasanja, parametara ili modula prolaze kroz Olympia Improvement Proposals (OIP), postupak koji definira ovaj ECIP. On opisuje i neobavezne module za hitnu pauzu i zaštitu izvršavanja te tokove za podređene DAO-e za delegirana područja potrošnje.

Zahtjevi za financiranje slijede [[ecip-1114]]. ECIP se nalazi na aplikacijskom sloju, sam ne zahtijeva izmjenu konsenzusa i ima status Draft.
