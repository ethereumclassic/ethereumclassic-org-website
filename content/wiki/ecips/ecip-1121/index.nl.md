---
title: Afstemming van de specificatie voor uitvoeringsclients (Olympia hard fork)
summary: Een concept met de EIP's van de uitvoeringslaag uit Cancun, Prague en Osaka die ETC-clients zouden overnemen, zonder wijzigingen voor feemarkt, blobs en Proof of Stake.
translation: machine
---

ECIP-1121 is op 2025-12-14 aangemaakt met "Ethereum Classic Community" als auteur. De ECIP noemt zichzelf de afsluiting aan de kant van de uitvoeringslaag van de Olympia-optieset, ECIP's 1111 tot en met 1120.

De ECIP somt EIP's op uit de upgrades [[cancun]], [[prague]] en [[fusaka]] van Ethereum die geen Proof of Stake of blobs nodig hebben. Daaronder zijn transient storage (EIP-1153), MCOPY (EIP-5656), de wijziging van SELFDESTRUCT in EIP-6780, precompiles voor BLS12-381 en secp256r1 (EIP-2537, EIP-7951), set-code-transacties (EIP-7702), historische blokhashes in de state (EIP-2935), de opcode CLZ (EIP-7939) en de RPC-methode eth_config (EIP-7910). Blob-EIP's zoals EIP-4844 zijn uitgesteld, EIP's voor de beacon chain zijn weggelaten, en EIP-1559 en EIP-3198 worden aan de ECIP's over de feemarkt overgelaten.

Het bericht over de feemarkt van 2026-03-30 op het ETC-blog omschrijft het als "grotendeels onomstreden" en los van het schatkistdebat uit te voeren. De activeringsblokken zijn TBD en het is een Draft. [[ecip-1130]] bestrijkt een vergelijkbaar terrein met een smallere set.
