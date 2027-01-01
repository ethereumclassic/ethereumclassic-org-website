---
title: Protocollo di consenso Clique proof-of-authority
summary: Il consenso Clique proof-of-authority, adottato da EIP-225 di Ethereum nel 2019 per Kotti, la testnet cross-client di ETC.
translation: machine
---

Clique è stato scritto da Péter Szilágyi per go-ethereum come [EIP-225](https://github.com/ethereum/EIPs/issues/225), dopo gli attacchi di spam del 2017 contro Ropsten, la testnet Proof of Work di Ethereum. I firmatari autorizzati sigillano i blocchi a turno e votano per aggiungere o rimuovere altri firmatari, usando campi già presenti nell'header, così che i client possano aggiungerlo con poco codice.

[[talha-cross]] ha aperto la [PR 7](https://github.com/ethereumclassic/ECIPs/pull/7) il 2019-01-07 per adottarlo come ECIP-1048 “in preparation of the Kotti cross-client proof-of-authority testnet” (in preparazione della testnet cross-client proof-of-authority Kotti). È stata unita il 2019-01-14 ed è Final. La testnet [[kotti|Kotti]] funziona con questo protocollo.
