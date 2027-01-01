---
title: Fork 2 (Stinger), frame transactions en protocolupgrades
summary: Concept voor de Meta-ECIP van de Stinger hard fork, die frame transactions en de benodigde EIP's toevoegt, zodat ETC-accounts op post-kwantumhandtekeningen kunnen overstappen.
translation: machine
---

[[cody-burns]], [[diego-ll]] en [[istora-mandiri]] maakten ECIP-1133 aan op 2026-12-05. De ECIP definieert de [[stinger]] hard fork, die EIP-8141, frame transactions, naar ETC brengt in de vorm die Ethereum in [[hegota]] activeert.

Bij een frame transaction keurt de eigen code van het account of een verifier in het protocol de transactie goed. EIP-8141 definieert twee verifiers, secp256k1 en het post-kwantumschema leanSPHINCS. Met EIP-7851 kan een account zijn ECDSA-sleutel uitschakelen, en die wijziging is onomkeerbaar.

De andere tien EIP's zijn EIP-2780, EIP-7623, EIP-7708, EIP-7778, EIP-7825, EIP-7928, EIP-7976, EIP-8037, EIP-8038 en EIP-8246. Acht daarvan komen uit de Amsterdam-upgrade van Ethereum, onderdeel van [[glamsterdam]].

De fork vereist [[ecip-1132|ECIP-1132]] en [[ecip-1131|ECIP-1131]]. De auteurs verwachten dat de ECIP nog verandert voordat die de status Draft verlaat, omdat de gevolgde concepten van Ethereum nog veranderen. De activeringsblokken voor Mordor en mainnet zijn TBD.
