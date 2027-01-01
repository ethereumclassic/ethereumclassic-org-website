---
title: Testnet Mordor
summary: La principale testnet di Ethereum Classic, una catena Proof of Work Etchash con chain ID 63, lanciata nell'ottobre 2019 per sostituire Morden, Kensington e Nazgul.
translation: machine
---

Mordor fu annunciata il 2019-10-04 come testnet Proof of Work Ethash a lancio equo, supportata da tutti i client di ETC e destinata a sostituire le testnet [[morden|Morden]], [[kensington|Kensington]] e [[nazgul|Nazgul]] ([post di lancio](https://ethereumclassic.org/blog/2019-10-04-mordor-testnet-launch)). Il suo blocco genesi è datato 2019-10-03 22:31 UTC ([blocco 0](https://etc-mordor.blockscout.com/block/0)). Come la mainnet, oggi usa Etchash per il mining, e gli aggiornamenti di ETC si attivano su Mordor prima di arrivare sulla [[mainnet]].

La moneta è il Mordor Ether (METC), distribuito da faucet gestiti da volontari oppure minato in locale con `geth --mordor --mine` in Core-Geth ([guida alla testnet](https://ethereumclassic.org/blog/2023-06-13-using-the-etc-testnet-mordor)). La ETC Cooperative gestisce l'endpoint pubblico `https://rpc.mordor.etccooperative.org`, e [[0xrpc]], [[etc-network-info]], [[thirdweb]] e [[blockscout-api-rpc|Blockscout]] ne offrono di utilizzabili senza chiave. [[tatum]], [[swiftnodes]], [[getblock]] e [[routemesh]] servono Mordor con una chiave gratuita o con un limite di richieste stretto. Blockscout gestisce un [explorer](https://etc-mordor.blockscout.com). I faucet elencati in ethereum-lists sono [HebeSwap](https://easy.hebeswap.com/#/faucet) e [faucet.mordortest.net](https://faucet.mordortest.net). La configurazione si trova su [github.com/mordortestnet](https://github.com/mordortestnet).

La testnet Proof of Authority [[kotti]], non più in funzione, ha operato accanto a Mordor finché Core-Geth non l'ha rimossa a luglio 2023.
