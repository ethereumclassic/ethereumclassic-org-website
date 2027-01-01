---
title: ETC rifiuta ProgPoW
summary: Una call dei core developer del 2019-11-21 ha raggiunto un consenso di massima per rifiutare ECIP-1070 ProgPoW, mentre la proposta Keccak-256, ECIP-1049, è rimasta senza una conclusione.
caption: I core developer rifiutano ProgPoW e lasciano aperta la questione Keccak.
translation: machine
---

La call si tenne sul Discord di ETC alle 13:00 UTC del 2019-11-21 per valutare tre opzioni, [[ecip-1049]] (SHA-3), [[ecip-1070]] (ProgPoW) e il mantenimento di Ethash. Negli appunti [[yaz-khoury]] disse “dovremmo mandare a ETH un segnale chiaro e rifiutarlo”. Greg disse “i client upstream ce l'hanno, quindi dovremmo almeno prenderlo in considerazione”, Alex disse che ProgPoW “va ritoccato di continuo, un'enorme falla di sicurezza”, e [[wei-tang|Wei]] chiese “un processo aperto per consentirlo in futuro”. L'esito fu “un consenso di massima per rifiutarlo, con la possibilità di riportarlo in bozza se qualcuno se ne fa promotore”. Su Keccak-256 gli appunti registrano “ancora nessuna conclusione” ([issue 174](https://github.com/ethereumclassic/ECIPs/issues/174)).

La pull request di Khoury che segnava ECIP-1070 come Rejected fu integrata lo stesso giorno alle 17:13 UTC ([PR 193](https://github.com/ethereumclassic/ECIPs/pull/193)). AMBCrypto citò un precedente post in cui [[bob-summerwill]] sollevava la questione di “possibili cause legali future”, dato che gli sviluppatori anonimi dietro IfDefElse non volevano firmare accordi di licenza per i contributori. Terry Culver, CEO di [[etc-labs]], disse ad AMBCrypto via e-mail che “ETC non sta valutando di cambiare l'algoritmo di mining” ([AMBCrypto](https://eng.ambcrypto.com/ethereum-classic-rejects-progpow-while-sha-3-gains-majority-support/)).
