---
title: MESS (Modified Exponential Subjective Scoring)
summary: MESS, een regel in Core-Geth uit 2020 waarmee nodes na de aanvallen van augustus 2020 diepe reorgs weerstonden. ECIP-1110 schakelde MESS uit op het Spiral-blok in 2024.
translation: machine
---

meowsbits stelde MESS voor op 2020-09-09, na de 51%-aanvallen van augustus 2020. Het berust op één principe, dat in de ECIP wordt geciteerd.

> Kleine reorgs zijn normaal en gezond; grote reorgs zijn verdacht.

Een node met MESS vergelijkt een voorgesteld ketensegment met het eigen segment op basis van de totale moeilijkheid en de tijd sinds hun gemeenschappelijke voorouder. Hoe langer het concurrerende segment verborgen is gehouden, hoe meer extra moeilijkheid het nodig heeft voordat de node erop overschakelt. Reorgs van minder dan ongeveer tien minuten ondervinden geen gevolgen. Het is een aangepaste vorm van Exponential Subjective Scoring van Vitalik Buterin en laat de consensusregels ongemoeid, dus is het ingediend als ECBP en was er geen hard fork nodig.

MESS werd gedemonstreerd op een testnetwerk met de naam messnet en daarna op Mordor. [[core-geth]] zette het voor mainnet aan bij blok 11,380,000, bereikt op 2020-10-11 ([[mess-on]]). Core-Geth was de enige client die het implementeerde. [[ecip-1110]] deactiveerde MESS bij blok 19,250,000, de [[spiral]]-fork, in februari 2024, en de status van ECIP-1100 veranderde in Replaced.
