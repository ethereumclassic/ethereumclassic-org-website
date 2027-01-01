---
summary: Il primo hard fork proprio di ETC, al blocco 2,500,000 il 2016-10-25. Ha adottato il nuovo prezzo del gas di EIP-150 per fermare gli attacchi di spam del 2016 sugli opcode pesanti in IO.
caption: Gli opcode di IO costano di più dopo lo spam del 2016.
translation: machine
---

A ottobre 2016 sia Ethereum sia Ethereum Classic sono stati colpiti da uno spam di transazioni che usava opcode con un prezzo molto inferiore al loro costo per i nodi. La sincronizzazione rallentava e le transazioni valide aspettavano a lungo prima di entrare in un blocco. Ethereum ha risolto il problema con Tangerine Whistle al blocco 2,463,000. Ethereum Classic ha adottato le stesse modifiche al gas di EIP-150 come [[ecip-1015]], scritto da Cody W Burns, e le ha attivate al proprio blocco 2,500,000 il 2016-10-25.

EIP-150 ha alzato il costo in gas di `EXTCODESIZE`, `EXTCODECOPY`, `BALANCE`, `SLOAD`, `CALL` e `SELFDESTRUCT`, e ha limitato il gas che una chiamata può passare a 63/64 di quello rimasto. L'ECIP comprendeva anche il lavoro di coordinamento, per far arrivare le versioni di Classic Geth e Parity a pool, exchange e wallet.

Il fork è passato senza una scissione della rete. È stato il primo aggiornamento del protocollo su Ethereum Classic dopo il [[dao-fork]].

L'annuncio: [Gas Reprice Hard Fork on ETC block 2,500,000 (October 25)](/blog/2016-10-17-gas-reprice-hard-fork/).
