---
title: Mordor-testnet
summary: Het belangrijkste testnet van Ethereum Classic, een Proof-of-Work-keten met Etchash en chain ID 63, gelanceerd in oktober 2019 ter vervanging van Morden, Kensington en Nazgul.
translation: machine
---

Mordor werd op 2019-10-04 aangekondigd als een Ethash-Proof-of-Work-testnet met een eerlijke lancering, ondersteund door alle ETC-clients en bedoeld om de testnets [[morden|Morden]], [[kensington|Kensington]] en [[nazgul|Nazgul]] te vervangen ([lanceringsbericht](https://ethereumclassic.org/blog/2019-10-04-mordor-testnet-launch)). Het genesisblok is gedateerd 2019-10-03 22:31 UTC ([blok 0](https://etc-mordor.blockscout.com/block/0)). Net als het mainnet wordt het nu met Etchash gemined, en ETC-upgrades worden op Mordor actief voordat ze het [[mainnet]] bereiken.

De munt is Mordor Ether (METC), uitgedeeld door faucets van vrijwilligers of lokaal gemined met `geth --mordor --mine` in Core-Geth ([testnethandleiding](https://ethereumclassic.org/blog/2023-06-13-using-the-etc-testnet-mordor)). De ETC Cooperative beheert het openbare endpoint `https://rpc.mordor.etccooperative.org`, en [[0xrpc]], [[etc-network-info]], [[thirdweb]] en [[blockscout-api-rpc|Blockscout]] bieden endpoints zonder sleutel aan. [[tatum]], [[swiftnodes]], [[getblock]] en [[routemesh]] bedienen Mordor achter een gratis sleutel of een strenge snelheidslimiet. Blockscout draait een [explorer](https://etc-mordor.blockscout.com). Faucets die in ethereum-lists staan, zijn [HebeSwap](https://easy.hebeswap.com/#/faucet) en [faucet.mordortest.net](https://faucet.mordortest.net). De configuratie staat op [github.com/mordortestnet](https://github.com/mordortestnet).

Het buiten gebruik gestelde Proof-of-Authority-testnet [[kotti]] draaide naast Mordor totdat Core-Geth het in juli 2023 liet vallen.
