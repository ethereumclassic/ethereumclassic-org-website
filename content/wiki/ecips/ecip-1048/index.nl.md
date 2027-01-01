---
title: Clique, een consensusprotocol met proof of authority
summary: Clique, consensus met proof of authority, in 2019 overgenomen uit EIP-225 van Ethereum voor Kotti, een ETC-testnet voor meerdere clients.
translation: machine
---

Clique is door Péter Szilágyi voor go-ethereum geschreven als [EIP-225](https://github.com/ethereum/EIPs/issues/225), na spamaanvallen in 2017 op Ropsten, het Proof-of-Work-testnet van Ethereum. Geautoriseerde ondertekenaars verzegelen om de beurt blokken, en ondertekenaars stemmen andere ondertekenaars toe of weg, met bestaande headervelden, zodat clients het met weinig code kunnen toevoegen.

[[talha-cross]] opende op 2019-01-07 [PR 7](https://github.com/ethereumclassic/ECIPs/pull/7) om het over te nemen als ECIP-1048 "ter voorbereiding van het Kotti-testnet met proof of authority voor meerdere clients". De PR werd op 2019-01-14 gemerged en de ECIP is Final. Het [[kotti|Kotti]]-testnet draait erop.
