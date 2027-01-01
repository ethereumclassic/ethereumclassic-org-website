---
title: Testnet Kensington
summary: Una testnet Proof of Work Ethash di breve durata del giugno 2019, creata per provare l'aggiornamento Atlantis su più client e sostituita da Mordor nell'ottobre dello stesso anno.
translation: machine
---

Kensington era una testnet Proof of Work temporanea per provare [[atlantis]] prima della mainnet. I suoi file di configurazione furono caricati nel repository [eth-classic/kensington](https://github.com/eth-classic/kensington) il 2019-06-04, con Atlantis fissato al blocco 100 ([ECIP-1054](https://ecips.ethereumclassic.org/ECIPs/ecip-1054)).

Il [post sul lancio di Mordor](https://ethereumclassic.org/blog/2019-10-04-mordor-testnet-launch) la elenca così.

> Genesi 2019, Proof-of-Work Ethash, Görli Testnet Initiative e ChainSafe, test ad hoc di `Atlantis`, Morden - Starting Nonce = Kensington, supporto di tutti i client

I file di genesi indicano chain ID 1337 e network ID 88 ([genesi Multi-Geth](https://github.com/eth-classic/kensington/blob/master/mgeth.json)). Il chain ID 1337 è anche quello predefinito di diverse catene di sviluppo locali, quindi un wallet che ha ancora Kensington salvata le confonderà. Potevano connettersi Parity Ethereum 2.4.7, Geth Classic 6.0.6 e Multi-Geth 1.9.1 o successive.

Nell'ottobre 2019 il repository fu aggiornato per dire che [[mordor]] l'aveva sostituita.
