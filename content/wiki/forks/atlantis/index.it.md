---
summary: L'aggiornamento di ETC del 2019-09-12 al blocco 8,772,000 che ha aggiunto le modifiche di Spurious Dragon e Byzantium, tra cui REVERT, STATICCALL e i codici di stato nelle ricevute.
caption: Porta le modifiche EVM di Byzantium.
translation: machine
---

Atlantis ha portato su Ethereum Classic le modifiche di Spurious Dragon e Byzantium che ancora mancavano rispetto a Ethereum. Si è attivato al blocco 8,772,000 il 2019-09-12, come previsto da [[ecip-1054]] di meowsbits.

Ha attivato dieci EIP. Da Spurious Dragon sono arrivate la pulizia dello state trie (EIP-161) e il limite alla dimensione del codice dei contratti (EIP-170). Da Byzantium sono arrivati gli opcode `REVERT`, `RETURNDATASIZE`, `RETURNDATACOPY` e `STATICCALL`, i precompilati `alt_bn128` e di esponenziazione modulare, i codici di stato delle transazioni nelle ricevute (EIP-658) e un aggiustamento della difficoltà che tiene conto degli uncle (EIP-100).

Le funzionalità di Constantinople sono state lasciate fuori di proposito, per poter testare queste modifiche da sole. Sono arrivate poi con [[agharta]]. Prima della mainnet, Atlantis è girato su [[kensington|Kensington]] al blocco 100, su [[kotti]] al 716,617 e su [[morden|Morden Classic]] al 4,729,274 tra giugno e luglio 2019.

L'annuncio: [Atlantis Hard Fork Upgrade](/blog/2019-09-12-atlantis-hard-fork-upgrade/).
