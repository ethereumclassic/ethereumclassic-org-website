---
summary: Il primo dei due fork PQAI previsti su ETC. Aggiunge EIP-7702 e una base fee fissata a zero. L'obiettivo è Mordor all'inizio di febbraio 2027 e la mainnet nel primo trimestre del 2027.
caption: Gli account possono eseguire codice, e la base fee è zero.
translation: machine
---

Wasp è il primo dei due fork del piano PQAI, che prepara gli account di Ethereum Classic per il giorno in cui un computer quantistico potrà violare le firme di oggi. A specificarlo è [[ecip-1132|ECIP-1132]], di [[cody-burns]], [[diego-ll]] e [[istora-mandiri]]. È una bozza, e i suoi blocchi su Mordor e sulla mainnet sono TBD.

Il fork riprende cinque EIP dagli aggiornamenti [[london]], [[cancun]] e [[prague]] di Ethereum:

- EIP-7702 permette a un indirizzo esistente di eseguire il codice di un contratto. In seguito un account può usarlo per passare a firme post-quantistiche mantenendo il proprio indirizzo.
- EIP-1559 introduce il formato di transazione più recente. [[ecip-1131|ECIP-1131]] fissa la base fee a zero, così nulla viene bruciato e i miner ricevono l'intera commissione.
- EIP-1153 aggiunge il transient storage.
- EIP-5656 aggiunge l'opcode `MCOPY`.
- EIP-6780 limita `SELFDESTRUCT` ai contratti creati nella stessa transazione.

Una devnet pubblica esegue Wasp dal 2026-12-20 con [[core-geth]], [[geth-classic]], [[nethermind-etc-plugin]] e [[retc]]. Alla [[community-call-65]] i maintainer dei client hanno concordato di puntare a un'attivazione su Mordor all'inizio di febbraio 2027. L'obiettivo per la mainnet è il primo trimestre del 2027. Ogni nodo avrà bisogno di una nuova versione prima del fork, e la [pagina PQAI](/pqai/) segue a che punto è ciascun client. [[stinger]] è il secondo fork.
