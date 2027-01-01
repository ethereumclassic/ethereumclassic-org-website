---
title: MESS (Modified Exponential Subjective Scoring) deactiveren
summary: Schakelde MESS (ECBP-1100) in Core-Geth standaard uit bij blok 19,250,000, het blok van de Spiral-fork, na de overstap van Ethereum naar Proof of Stake.
translation: machine
---

[[meowsbits]] schreef ECIP-1110 op 2023-09-17. MESS ([[ecip-1100]]) is in 2020 toegevoegd als tijdelijke bescherming tegen diepe reorganisaties, in een tijd dat de veel grotere Ethash-hashrate van Ethereum op ETC kon worden gericht. De ECIP betoogt dat ETC, nadat Ethereum in september 2022 op Proof of Stake was overgestapt, ongeveer 85% van de overgebleven compatibele hashrate had, zodat de kosten van een subjectieve regel voor ketenkeuze zwaarder wogen dan het risico dat ze afdekte.

MESS werd standaard gedeactiveerd bij blok 19,250,000 op mainnet, samen met [[spiral]], en bij blok 10,400,000 op Mordor. [[core-geth]] v1.12.17 bevat de wijziging, samen met een vlag om die te overschrijven, `--override.ecbp1100-deactivate`. Core-Geth was de enige client die MESS implementeerde, dus andere clients hoefden niets te veranderen. ECIP-1100 is als Replaced gemarkeerd door deze ECIP, die Active is.
