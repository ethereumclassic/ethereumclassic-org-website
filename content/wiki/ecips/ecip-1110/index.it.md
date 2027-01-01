---
title: Disattivare MESS (Modified Exponential Subjective Scoring)
summary: Ha disattivato MESS (ECBP-1100) per impostazione predefinita in Core-Geth al blocco 19,250,000, il blocco del fork Spiral, dopo il passaggio di Ethereum alla Proof of Stake.
translation: machine
---

[[meowsbits]] ha scritto ECIP-1110 il 2023-09-17. MESS ([[ecip-1100]]) era stato aggiunto nel 2020 come protezione temporanea contro le riorganizzazioni profonde, in un periodo in cui l'hashrate Ethash di Ethereum, molto più grande, poteva essere puntato contro ETC. L'ECIP sostiene che, dopo il passaggio di Ethereum alla Proof of Stake nel settembre 2022, ETC deteneva circa l'85% dell'hashrate compatibile rimasto, per cui il costo di mantenere una regola soggettiva di scelta della catena superava il rischio che copriva.

MESS è stato disattivato per impostazione predefinita al blocco 19,250,000 sulla mainnet, insieme a [[spiral]], e al blocco 10,400,000 su Mordor. [[core-geth]] v1.12.17 include la modifica insieme a un'opzione per forzarla, `--override.ecbp1100-deactivate`. Core-Geth era l'unico client che implementava MESS, quindi nessun altro client ha richiesto modifiche. ECIP-1100 è segnato come Replaced da questo ECIP, che è Active.
