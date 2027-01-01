---
title: Aggiornamenti EVM e di protocollo Spiral
summary: Il Meta ECIP dell'hard fork Spiral, che ha portato su ETC modifiche EVM di Shanghai come PUSH0 al blocco 19,250,000 il 2024-02-05.
translation: machine
---

Christos Ziogas, [[diego-ll]] e [[meowsbits]] della [[etc-cooperative]] hanno creato ECIP-1109 il 2023-05-10. Adotta quattro EIP dall'aggiornamento [[shanghai]] di Ethereum, cioè EIP-3651 (COINBASE warm), EIP-3855 (l'opcode PUSH0), EIP-3860 (un limite di dimensione e il calcolo del gas per l'initcode) ed EIP-6049 (un avviso di deprecazione per SELFDESTRUCT).

Esclude EIP-4399 (PREVRANDAO) ed EIP-4895 (i prelievi dalla beacon chain), che dipendono dalla Proof of Stake. Su ETC l'opcode 0x44 continua a restituire la difficoltà del blocco.

Mordor ha attivato le modifiche al blocco 9,957,000 nel novembre 2023. La mainnet è seguita al blocco 19,250,000 il 2024-02-05 alle 01:37 UTC, con [[core-geth]] v1.12.17 come versione che includeva il supporto. MESS è stato disattivato allo stesso blocco con [[ecip-1110]]. L'ECIP è Final.
