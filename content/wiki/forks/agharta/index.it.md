---
summary: L'aggiornamento di ETC del 2020-01-12 al blocco 9,573,000 che ha aggiunto gli opcode CREATE2, EXTCODEHASH e di shift bit a bit di Constantinople, senza la modifica di SSTORE di EIP-1283.
caption: Le modifiche di Constantinople, CREATE2 compreso.
translation: machine
---

Agharta ha portato su Ethereum Classic gli opcode EVM dell'aggiornamento Constantinople di Ethereum. Si è attivato al blocco 9,573,000 il 2020-01-12, come previsto da [[ecip-1056]] di meowsbits e Wei Tang.

Ha attivato tre EIP. EIP-145 aggiunge le istruzioni di shift bit a bit, EIP-1014 aggiunge l'opcode `CREATE2` ed EIP-1052 aggiunge `EXTCODEHASH`. Ha incluso anche la modifica Petersburg di Ethereum, che ha eliminato la misurazione netta del gas di `SSTORE` di EIP-1283 dopo la scoperta di un problema di reentrancy.

Le testnet sono partite prima. [[morden|Morden Classic]] è passata al blocco 5,000,381 il 2019-11-13, Mordor al 301,243 il 2019-11-20 e Kotti al 1,705,549 il 2019-12-11.

L'annuncio: [Agharta Hard Fork Upgrade](/blog/2020-01-11-agharta-hard-fork-upgrade/).
