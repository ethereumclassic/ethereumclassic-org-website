---
title: Fusaka
summary: Ethereumova nadogradnja od 2025-12-03 koja je dodala PeerDAS, gornju granicu gasa po transakciji i opkod CLZ. Nacrt ECIP-1121 navodi njezine EIP-ove izvršnog sloja za ETC, bez blobova.
caption: Čvorovi uzorkuju podatke blobova umjesto da ih preuzimaju u cijelosti.
translation: machine
---

Fusaka (Fulu na konsenzusnom sloju, Osaka na izvršnom sloju) aktivirana je na Ethereumu u bloku 23.935.694 dana 2025-12-03 u 21:49 UTC. Njezine izmjene navodi EIP-7607. Glavna je PeerDAS (EIP-7594), kod kojeg čvorovi uzorkuju podatke blobova umjesto da ih preuzimaju u cijelosti. Među ostalima su gornja granica gasa po transakciji od 2^24 (EIP-7825), ograničenja i više cijene gasa za `MODEXP` (EIP-7823, EIP-7883), ograničenje veličine bloka od 10 MiB (EIP-7934), opkod `CLZ` (EIP-7939) i predkompilirani ugovor za secp256r1 (EIP-7951).

Ethereum Classic nije aktivirao Fusaku. [[ecip-1121]], prijedlog u statusu Draft za predloženu nadogradnju [[olympia]], navodi EIP-7825, EIP-7883, EIP-7910, EIP-7934, EIP-7935, EIP-7939 i EIP-7951 za klijente ETC-a. Odgađa blob EIP-ove, isključuje EIP-7917 jer je vezan uz beacon lanac i isključuje eth/69 (EIP-7642) jer izostavlja ukupnu težinu. Ne određuje blok aktivacije.
