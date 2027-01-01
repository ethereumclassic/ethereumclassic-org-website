---
title: Протокол консенсуса Clique на proof-of-authority
summary: Консенсус Clique на proof-of-authority, перенятый из EIP-225 Ethereum в 2019 году для Kotti, общей тестовой сети ETC для разных клиентов.
aliases: [ECIP-1048]
translation: machine
---

Clique за авторством Péter Szilágyi появился для go-ethereum в виде [EIP-225](https://github.com/ethereum/EIPs/issues/225) после спам-атак на Ropsten, тестовую сеть Ethereum на Proof of Work, в 2017 году. Уполномоченные подписанты по очереди запечатывают блоки и голосованием добавляют или исключают других подписантов, используя существующие поля заголовка, чтобы клиентам хватало небольшого объёма кода для поддержки.

[[talha-cross]] открыл [PR 7](https://github.com/ethereumclassic/ECIPs/pull/7) 2019-01-07, чтобы принять его как ECIP-1048 «in preparation of the Kotti cross-client proof-of-authority testnet» (для подготовки общей тестовой сети Kotti на proof-of-authority). Он был принят 2019-01-14 и имеет статус Final. На нём работает тестовая сеть [[kotti|Kotti]].
