---
title: Тестовая сеть Mordor
summary: Основная тестовая сеть Ethereum Classic, сеть Etchash на Proof of Work с chain ID 63, запущенная в октябре 2019 года на замену Morden, Kensington и Nazgul.
translation: machine
---

Mordor объявили 2019-10-04 как тестовую сеть на Ethash Proof of Work с честным запуском, поддерживаемую всеми клиентами ETC и призванную заменить тестовые сети [[morden|Morden]], [[kensington|Kensington]] и [[nazgul|Nazgul]] ([публикация о запуске](https://ethereumclassic.org/blog/2019-10-04-mordor-testnet-launch)). Её генезис-блок датирован 2019-10-03 22:31 UTC ([блок 0](https://etc-mordor.blockscout.com/block/0)). Как и Mainnet, сейчас она майнится на Etchash, и обновления ETC активируются в Mordor раньше, чем доходят до [[mainnet]].

Её монета это Mordor Ether (METC), его раздают краны добровольцев или майнят локально командой `geth --mordor --mine` в Core-Geth ([руководство по тестовой сети](https://ethereumclassic.org/blog/2023-06-13-using-the-etc-testnet-mordor)). ETC Cooperative поддерживает публичный эндпоинт `https://rpc.mordor.etccooperative.org`, а [[0xrpc]], [[etc-network-info]], [[thirdweb]] и [[blockscout-api-rpc|Blockscout]] предлагают эндпоинты без ключа. [[tatum]], [[swiftnodes]], [[getblock]] и [[routemesh]] обслуживают Mordor с бесплатным ключом или жёстким лимитом запросов. Blockscout поддерживает [обозреватель](https://etc-mordor.blockscout.com). Краны, перечисленные в ethereum-lists, это [HebeSwap](https://easy.hebeswap.com/#/faucet) и [faucet.mordortest.net](https://faucet.mordortest.net). Конфигурация лежит на [github.com/mordortestnet](https://github.com/mordortestnet).

Наряду с Mordor работала ныне закрытая сеть на proof of authority ([[kotti]]), пока Core-Geth не убрал её в июле 2023 года.
