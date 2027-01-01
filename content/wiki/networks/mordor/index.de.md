---
title: Mordor-Testnet
summary: Das wichtigste Testnet von Ethereum Classic, eine Proof-of-Work-Chain mit Etchash und der Chain-ID 63, im Oktober 2019 als Ersatz für Morden, Kensington und Nazgul gestartet.
translation: machine
---

Mordor wurde am 2019-10-04 als Ethash-Proof-of-Work-Testnet mit Fair Launch angekündigt, unterstützt von allen ETC-Clients, und sollte die Testnets [[morden|Morden]], [[kensington|Kensington]] und [[nazgul|Nazgul]] ersetzen ([Beitrag zum Start](https://ethereumclassic.org/blog/2019-10-04-mordor-testnet-launch)). Sein Genesis-Block ist auf 2019-10-03 22:31 UTC datiert ([Block 0](https://etc-mordor.blockscout.com/block/0)). Wie das Mainnet wird es heute mit Etchash gemint, und ETC-Upgrades werden auf Mordor aktiviert, bevor sie das [[mainnet]] erreichen.

Die Coin ist Mordor Ether (METC), die von ehrenamtlich betriebenen Faucets ausgegeben oder mit `geth --mordor --mine` in Core-Geth lokal gemint wird ([Testnet-Leitfaden](https://ethereumclassic.org/blog/2023-06-13-using-the-etc-testnet-mordor)). Die ETC Cooperative betreibt den öffentlichen Endpunkt `https://rpc.mordor.etccooperative.org`, und [[0xrpc]], [[etc-network-info]], [[thirdweb]] und [[blockscout-api-rpc|Blockscout]] bieten Endpunkte ohne Schlüssel an. [[tatum]], [[swiftnodes]], [[getblock]] und [[routemesh]] bedienen Mordor nur mit kostenlosem Schlüssel oder mit einem engen Rate-Limit. Blockscout betreibt einen [Explorer](https://etc-mordor.blockscout.com). Die in ethereum-lists aufgeführten Faucets sind [HebeSwap](https://easy.hebeswap.com/#/faucet) und [faucet.mordortest.net](https://faucet.mordortest.net). Die Konfiguration liegt unter [github.com/mordortestnet](https://github.com/mordortestnet).

Das eingestellte Proof-of-Authority-Testnet [[kotti]] lief neben Mordor, bis Core-Geth es im Juli 2023 entfernte.
