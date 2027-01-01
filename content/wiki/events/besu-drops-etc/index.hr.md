---
title: Besu ukida podršku za Ethereum Classic
summary: Besu 26.2.0, objavljen 2026-03-05, uklonio je podršku za Ethereum Classic i Mordor, nakon što ju je verzija 25.12.0 proglasila zastarjelom, zajedno s dokazom rada, 2025-12-12.
caption: Besu 26.2.0 uklanja podršku za Classic i Mordor.
translation: machine
---

Održavatelji klijenta Besu objavili su 2024-09-24 da je konsenzus s dokazom rada „predviđen za pojednostavljenje i zastarijevanje” te su svima koji ga žele zadržati preporučili dodatak (plugin), ali se „nisu obvezali izraditi takve dodatke” ([LF Decentralized Trust](https://www.lfdecentralizedtrust.org/blog/sunsetting-tessera-and-simplifying-hyperledger-besu)). Jedan je issue 2025-11-18 izložio uklanjanje ETC mainneta (mrežni ID 61) i Mordora (mrežni ID 7), uz pretpostavku da se „nijedan korisnik ne oslanja na Besu za mreže Ethereum Classica” ([issue 9460](https://github.com/besu-eth/besu/issues/9460)). Izdanje 25.12.0 od 2025-12-12 označilo je podršku za Classic i Mordor zastarjelom ([25.12.0](https://github.com/besu-eth/besu/releases/tag/25.12.0)).

Uklanjanje je spojeno 2026-02-09 u pull requestu 9671 ([PR 9671](https://github.com/besu-eth/besu/pull/9671)). Besu 26.2.0 isporučio ga je 2026-03-05 i među prijelomnim izmjenama naveo da je „podrška za ETC Classic u Besuu uklonjena. To obuhvaća sve hardforkove povezane s ETC-om, uključujući Mordor i Spiral” ([26.2.0](https://github.com/besu-eth/besu/releases/tag/26.2.0)). Besu je podržavao ETC od 2019. ([[besu-adds-etc]]).

Podrška za ETC u Besuu nastavila se u dodatku [[besu-etc-plugin]], čije je prvo stabilno izdanje, 26.6.1-etc, objavljeno 2026-07-03 i izgrađeno na verziji Besu 26.6.1 ([besu-etc-plugin](https://github.com/besu-etc/besu-etc-plugin/releases/tag/26.6.1-etc)).
