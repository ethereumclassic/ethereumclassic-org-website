---
title: The DAO je ispražnjen
summary: Greška ponovnog ulaska omogućuje napadaču da iz The DAO-a u podređeni DAO premjesti oko 3,6 milijuna ETH.
aliases: [Hakiranje The DAO-a]
caption: Greška ponovnog ulaska iz The DAO-a izvlači oko 3,6 milijuna ETH (i ETC).
location: Na internetu
translation: machine
---

Dana 2016-06-17, počevši od bloka 1718497, napadač je funkciju razdvajanja (split) The DAO-a rekurzivno pozivao iz nje same i u svakoj transakciji mnogo puta prikupljao ether. Oko 3,6 milijuna ETH, otprilike trećina ethera u The DAO-u, premješteno je u podređeni DAO na adresi `0x304a554a310c7e546dfe434669c62820b7d83490` ([Wikipedia](https://en.wikipedia.org/wiki/The_DAO)).

Pravila podređenog DAO-a zaključala su sredstva na oko 27 dana. Objava Ethereum Foundationa od istoga dana predložila je soft fork koji bi blokirao povlačenja, „BEZ VRAĆANJA UNATRAG” ([Ethereum Foundation](https://blog.ethereum.org/2016/06/17/critical-update-re-dao-vulnerability)). Mana koja je omogućavala uskraćivanje usluge potopila je soft fork, pa je Foundation umjesto njega isporučio hard fork, [[dao-fork]] na bloku 1.920.000 dana 2016-07-20. Lanac koji ga nije prihvatio nastavio je kao Ethereum Classic.
