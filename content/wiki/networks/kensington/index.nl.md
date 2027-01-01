---
title: Kensington-testnet
summary: Een kortlevend Ethash-Proof-of-Work-testnet uit juni 2019, opgezet om de Atlantis-upgrade op verschillende clients uit te proberen en in oktober van dat jaar vervangen door Mordor.
translation: machine
---

Kensington was een tijdelijk Proof-of-Work-testnet om [[atlantis]] vóór het mainnet uit te proberen. De configuratiebestanden werden op 2019-06-04 naar de repository [eth-classic/kensington](https://github.com/eth-classic/kensington) gepusht, met Atlantis ingesteld op blok 100 ([ECIP-1054](https://ecips.ethereumclassic.org/ECIPs/ecip-1054)).

Het [lanceringsbericht van Mordor](https://ethereumclassic.org/blog/2019-10-04-mordor-testnet-launch) vermeldt het zo.

> Genesis in 2019, Ethash Proof-of-Work, Görli Testnet Initiative & ChainSafe, ad-hoctests van `Atlantis`, Morden - Starting Nonce = Kensington, ondersteuning door alle clients

De genesisbestanden geven chain ID 1337 en netwerk-ID 88 ([Multi-Geth-genesis](https://github.com/eth-classic/kensington/blob/master/mgeth.json)). Chain ID 1337 is ook de standaardwaarde van verschillende lokale ontwikkelketens, dus een wallet waarin Kensington nog is opgeslagen, haalt de twee door elkaar. Parity Ethereum 2.4.7, Geth Classic 6.0.6 en Multi-Geth 1.9.1 of later konden meedoen.

In oktober 2019 werd de repository bijgewerkt met de mededeling dat [[mordor]] het had vervangen.
