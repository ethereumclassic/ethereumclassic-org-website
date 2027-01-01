---
title: Vodič za hardver za rudarenje
summary: Hardver za rudarenje ETC-a Etchashom, inačicom Ethasha iz ECIP-1099, s objašnjenjem GPU memorije i DAG-a te ASIC-a koji podržavaju Etchash.
translation: machine
---

Ethereum Classic rudari se hardverom i softverom kojima se rudario Ethereum dok 2022-09-15 nije prešao na dokaz uloga. Za početak ih usmjerite na [rudarski pool](/mining-pools/) koji podržava Ethereum Classic.

## Etchash

Algoritam rudarenja Ethereum Classica je Ethereumov Ethash s jednom malom izmjenom. Krajem 2020., tijekom [nadogradnje Thanos](/blog/2020-11-27-thanos-hard-fork-upgrade/), ETC je proveo [ECIP-1099](https://ecips.ethereumclassic.org/ECIPs/ecip-1099), koji je Ethash pretvorio u ono što je postalo poznato kao Etchash.

DAG je skup podataka koji rudar drži u memoriji i raste zajedno s lancem. Ethereumov DAG 2020. premašio je 4 GB, pa GPU-ovi s 4 GB memorije više nisu mogli rudariti ETH. Ethereum Classic uveo je tu izmjenu kako bi te kartice još nekoliko godina mogle rudariti ETC.

## Hardverski zahtjevi

Postoje dvije glavne vrste hardvera kojima se Ethereum Classic može isplativo rudariti.

### GPU-ovi

Najbolje grafičke kartice za rudarenje Ethereum Classica su one koje za svoj hashrate troše najmanje struje. Kartica treba i više memorije od veličine DAG-a, koja je 2026-10-27 iznosila 4.34 GB, pa kartice s 4 GB više ne rade. Prije odabira GPU-a potražite recenzije posebno o rudarenju Etchasha. Za prijedloge možete na internetu potražiti „Best GPUs for mining Ethereum Classic in [tekuća godina]”, a za više informacija posjetite [[whattomine|WhatToMine]] ([popis GPU kovanica](https://whattomine.com/coins?e4g=true)).

### ASIC-i

ASIC-i (Application Specific Integrated Circuits) su posebno proizvedeni čipovi osmišljeni, kao što ime kaže, za rudarenje samo jednog određenog algoritma. Isprva je Ethash zbog memorijski zahtjevnog DAG-a bio prilično otporan na ASIC-e, ali s vremenom je, kao i za sve isplative algoritme, nastao velik poticaj za izradu ASIC-a za Ethash, koji su se i pojavili na tržištu.

Dostupan je niz ASIC rudara za Ethereum Classic, koje možete pronaći pretraživanjem „Ethash ASIC Miners” na internetu, a u specifikaciji proizvođača provjerite podržavaju li Etchash.

## Podrška

Za dodatnu pomoć i savjete drugih rudara iz zajednice ETC-a javite se na kanalu #mining na [Discordu](/channels/).

## Veličina DAG-a 2026.

[[ecip-1099]] je na bloku 11,700,000 nadogradnjom [[thanos]] udvostručio duljinu epohe s 30,000 na 60,000 blokova, čime je DAG prepolovljen, a njegov rast usporen. Prijedlog je očekivao da će kartice s 4 GB moći rudariti još tri godine. Dana 2026-10-27 [minerstat](https://minerstat.com/dag-size-calculator) je procijenio Etchash DAG na 4.34 GB u epohi 427. Prema njegovoj procjeni DAG će premašiti 6 GB 2032-04-09.
