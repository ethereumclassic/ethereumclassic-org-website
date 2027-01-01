---
title: Fork 2 (Stinger), frame transakcije i nadogradnje protokola
summary: Nacrt Meta ECIP-a za hard fork Stinger, koji dodaje frame transakcije i EIP-ove koji su im potrebni, tako da ETC računi mogu prijeći na postkvantne potpise.
aliases: [ECIP-1133]
translation: machine
---

[[cody-burns]], [[diego-ll]] i [[istora-mandiri]] izradili su ECIP-1133 2026-12-05. On definira hard fork [[stinger]], koji na ETC donosi EIP-8141, frame transakcije, u obliku u kojem ga Ethereum aktivira u [[hegota]].

U frame transakciji transakciju odobrava vlastiti kod računa ili verifikator u protokolu. EIP-8141 definira dva verifikatora, secp256k1 i postkvantnu shemu leanSPHINCS. EIP-7851 omogućuje računu da isključi svoj ECDSA ključ, a ta je promjena nepovratna.

Ostalih deset EIP-ova su EIP-2780, EIP-7623, EIP-7708, EIP-7778, EIP-7825, EIP-7928, EIP-7976, EIP-8037, EIP-8038 i EIP-8246. Osam ih dolazi iz Ethereumove nadogradnje Amsterdam, dijela [[glamsterdam]].

Fork zahtijeva [[ecip-1132|ECIP-1132]] i [[ecip-1131|ECIP-1131]]. Autori očekuju da će se promijeniti prije nego što izađe iz statusa Draft, jer se Ethereumovi nacrti koje slijedi još mijenjaju. Aktivacijski blokovi za Mordor i mainnet još nisu određeni (TBD).
