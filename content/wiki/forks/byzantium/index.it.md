---
summary: L'aggiornamento di Ethereum del 2017 che ha aggiunto REVERT, STATICCALL e i precompilati per zk. ETC ha adottato le sue modifiche alla EVM con Atlantis nel 2019, senza il rinvio della bomba né il taglio della ricompensa.
caption: REVERT, STATICCALL e precompilati per gli zk-SNARK.
translation: machine
---

Byzantium si è attivato su Ethereum al blocco 4,370,000 il 2017-10-16. Ha aggiunto gli opcode `REVERT`, `RETURNDATASIZE`, `RETURNDATACOPY` e `STATICCALL`, i precompilati per le operazioni sulla curva `alt_bn128` e per l'esponenziazione modulare, i codici di stato nelle ricevute e una formula della difficoltà che tiene conto degli uncle. EIP-649 ha rinviato la difficulty bomb e ha tagliato la ricompensa per blocco da 5 a 3 ETH.

Ethereum Classic ha adottato le modifiche alla EVM e alle ricevute, più EIP-100, con [[atlantis]] al blocco 8,772,000 il 2019-09-12 ([[ecip-1054]]). EIP-649 non ne faceva parte. ETC aveva già rimosso la sua bomba con [[defuse-difficulty-bomb]] e stabilisce le ricompense secondo [[ecip-1017]].
