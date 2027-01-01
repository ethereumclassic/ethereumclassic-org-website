---
title: Un attacco ai bootnode impone una patch d'emergenza di Core-Geth
summary: Il 2026-03-18 è uscito Core-Geth v1.12.21 (Aegis) come patch d'emergenza contro un attacco che, con handshake ECIES malformati, mandava i bootnode di ETC in un ciclo continuo di crash.
aliases: [Aegis, Core-Geth v1.12.21]
caption: Core-Geth v1.12.21 corregge un attacco che causava crash a ripetizione nei bootnode.
translation: machine
---

[[core-geth]] v1.12.21, chiamato Aegis, è stato pubblicato il 2026-03-18 alle 23:26 UTC come “patch d'emergenza contro un attacco attivo ai bootnode di Ethereum Classic”. Traffico P2P malevolo sfruttava la mancata validazione dell'input nel percorso di handshake ECIES, “facendo andare i nodi in crash a ripetizione al riavvio”. La versione riprendeva tre correzioni da go-ethereum a monte, ossia una lunghezza minima corretta del testo cifrato, un controllo che la chiave pubblica remota si trovi sulla curva prevista e un limite di 2 KB per i messaggi di handshake RLPx. Non conteneva modifiche al consenso ([Aegis](https://github.com/etclabscore/core-geth/releases/tag/v1.12.21)).

La versione precedente, la v1.12.20, risaliva al 2024-06-10 ([Prophasis](https://github.com/etclabscore/core-geth/releases/tag/v1.12.20)). go-ethereum aveva pubblicato avvisi di sicurezza per il crash (CVE-2026-22862) il 2026-01-13 e per la falla della curva non valida (CVE-2026-26315) il 2026-02-18 ([GHSA-mr7q-c9w9-wh4h](https://github.com/advisories/GHSA-mr7q-c9w9-wh4h), [GHSA-m6j8-rg6r-7mv8](https://github.com/advisories/GHSA-m6j8-rg6r-7mv8)).

La pagina di ethereumclassic.com sugli audit di sicurezza afferma che quella linea di sviluppo “era rimasta 21 mesi senza manutenzione di sicurezza”, che i maintainer di etclabscore hanno pubblicato la v1.12.21 circa cinque ore dopo la segnalazione dell'attacco, usando correzioni che i core developer di ETC avevano comunicato in privato, e che restavano aperte quattro CVE note. La v1.12.22 è seguita il 2026-03-28 e la v1.13.0 di ethereumclassic/core-geth il 2026-09-14 ([audit di sicurezza di Core-Geth](https://ethereumclassic.com/build/clients/core-geth-security-audit)).
