---
title: Wasp
summary: Prvi od dva planirana PQAI forka na ETC-u. Dodaje EIP-7702 i osnovnu naknadu fiksiranu na nulu. Mordor se planira za početak veljače 2027., a mainnet za prvo tromjesečje 2027.
aliases: [PQAI Fork 1]
caption: Računi mogu izvršavati kod, a osnovna naknada iznosi nula.
translation: machine
---

Wasp je prvi od dvaju forkova u planu PQAI, koji priprema račune na Ethereum Classicu za dan kada kvantno računalo bude moglo probiti današnje potpise. Određuje ga [[ecip-1132|ECIP-1132]], čiji su autori [[cody-burns]], [[diego-ll]] i [[istora-mandiri]]. Riječ je o prijedlogu u statusu Draft, a blokovi za Mordor i mainnet još nisu određeni (TBD).

Fork preuzima pet EIP-ova iz Ethereumovih nadogradnji [[london]], [[cancun]] i [[prague]]:

- EIP-7702 omogućuje postojećoj adresi izvršavanje koda ugovora. Račun ga poslije može iskoristiti za prelazak na postkvantne potpise i pritom zadržati adresu.
- EIP-1559 donosi noviji format transakcija. [[ecip-1131|ECIP-1131]] fiksira osnovnu naknadu na nulu, pa se ništa ne spaljuje i rudari primaju cijelu naknadu.
- EIP-1153 dodaje privremenu pohranu.
- EIP-5656 dodaje opkod `MCOPY`.
- EIP-6780 ograničava `SELFDESTRUCT` na ugovore stvorene u istoj transakciji.

Javna razvojna mreža izvršava Wasp od 2026-12-20 s klijentima [[core-geth]], [[geth-classic]], [[nethermind-etc-plugin]] i [[retc]]. Na događaju [[community-call-65]] održavatelji klijenata dogovorili su se da ciljaju na aktivaciju na Mordoru početkom veljače 2027. Cilj za mainnet je prvo tromjesečje 2027. Svakom čvoru treba novo izdanje prije forka, a [stranica PQAI](/pqai/) prati dokle je koji klijent stigao. Drugi je fork [[stinger]].
