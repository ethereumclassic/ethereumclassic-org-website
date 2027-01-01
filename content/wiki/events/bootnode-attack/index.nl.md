---
title: Aanval op bootnodes dwingt tot een noodpatch van Core-Geth
summary: Op 2026-03-18 kwam Core-Geth v1.12.21 (Aegis) uit als noodpatch tegen een aanval waardoor ETC-bootnodes door misvormde ECIES-handshakes in een crashlus raakten.
aliases: [Aegis, Core-Geth v1.12.21]
caption: Core-Geth v1.12.21 verhelpt een crashlus-aanval op bootnodes.
translation: machine
---

[[core-geth]] v1.12.21, met de naam Aegis, werd op 2026-03-18 om 23:26 UTC gepubliceerd als "een noodpatch tegen een actieve aanval op bootnodes van Ethereum Classic". Kwaadaardig P2P-verkeer maakte misbruik van ontbrekende invoervalidatie in het codepad van de ECIES-handshake, "waardoor nodes na een herstart telkens opnieuw crashten". De release nam via cherry-picks drie upstream fixes van go-ethereum over, een gecorrigeerde minimale lengte van de cijfertekst, een controle dat de publieke sleutel van de tegenpartij op de verwachte kromme ligt en een limiet van 2 KB op berichten in de RLPx-handshake. Ze bevatte geen consensuswijzigingen ([Aegis](https://github.com/etclabscore/core-geth/releases/tag/v1.12.21)).

De vorige release, v1.12.20, dateerde van 2024-06-10 ([Prophasis](https://github.com/etclabscore/core-geth/releases/tag/v1.12.20)). go-ethereum had op 2026-01-13 een advisory gepubliceerd over de crash (CVE-2026-22862) en op 2026-02-18 een over de fout met een ongeldige kromme (CVE-2026-26315) ([GHSA-mr7q-c9w9-wh4h](https://github.com/advisories/GHSA-mr7q-c9w9-wh4h), [GHSA-m6j8-rg6r-7mv8](https://github.com/advisories/GHSA-m6j8-rg6r-7mv8)).

De pagina met de beveiligingsaudit op ethereumclassic.com zegt dat de releaselijn "21 maanden zonder beveiligingsonderhoud was geweest", dat de maintainers van etclabscore v1.12.21 ongeveer vijf uur na de melding van de aanval maakten op basis van fixes die ETC-core developers vertrouwelijk hadden doorgegeven, en dat er vier bekende CVE's open bleven. v1.12.22 volgde op 2026-03-28 en v1.13.0 van ethereumclassic/core-geth op 2026-09-14 ([beveiligingsaudits van Core-Geth](https://ethereumclassic.com/build/clients/core-geth-security-audit)).
