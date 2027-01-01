---
summary: L'aggiornamento di ETC del 2024 che ha portato le modifiche alla EVM di Shanghai, tra cui PUSH0, al blocco 19,250,000. Allo stesso blocco MESS si è disattivato.
caption: Le modifiche di Shanghai. MESS si disattiva.
translation: machine
---

Spiral ha portato su Ethereum Classic le funzionalità dell'aggiornamento Shanghai di Ethereum, per restare compatibile con Ethereum.

L'annuncio: [Spiral Upgrade Retrospective: Success](/blog/2024-02-23-spiral-upgrade-retrospective-success/).

Spiral si è attivato al blocco 19,250,000, minato il 2024-02-05 alle 01:37 UTC, dopo i test su Mordor dal blocco 9,957,000. [[ecip-1109]] comprende EIP-3651 (COINBASE "caldo"), EIP-3855 (PUSH0), EIP-3860 (limite e misurazione dell'initcode) ed EIP-6049 (avviso di deprecazione di SELFDESTRUCT). Lascia fuori EIP-4399, quindi su ETC l'opcode 0x44 restituisce ancora la difficoltà del blocco, ed EIP-4895, perché ETC non ha validatori. [[ecip-1110]] ha fissato lo stesso blocco per disattivare MESS, vedi [[mess-off]].
