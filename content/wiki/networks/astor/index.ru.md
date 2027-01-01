---
title: Тестовая сеть Astor
summary: Экспериментальная тестовая сеть для Proof of Work на Keccak-256, изменения майнинга, предложенного в ECIP-1049, с chain ID 212 в Hyperledger Besu с 2021 года до удаления из Besu в 2023 году.
translation: machine
---

Astor был тестовой сетью для майнинга на Keccak-256 (SHA3) вместо Ethash, то есть изменения, которое предлагает [[ecip-1049]]. [Публикация о запуске Mordor](https://ethereumclassic.org/blog/2019-10-04-mordor-testnet-launch) называет его среди тестовых сетей ETC 2019 года.

> 2019 Genesis, SHA3 Proof-of-Work, нет поддержки клиентов, экспериментальная тестовая сеть

Hyperledger Besu добавил конфигурацию Astor 2021-03-14 с chain ID 212 и ECIP-1049, активным с генезис-блока ([Besu PR 2017](https://github.com/besu-eth/besu/pull/2017)). Pull request в Core-Geth для майнинга на Keccak содержал конфигурацию Astor с network ID и chain ID 212 и был закрыт без слияния ([Core-Geth PR 369](https://github.com/etclabscore/core-geth/pull/369)). В заметках созвона основных разработчиков от 2022-02-23 состояние работ описано так.

> Поддержка Astor уже встроена в Besu. Для core-Geth есть pull request (и блоки в Astor успешно намайнены), но нужна некоторая переработка архитектуры, чтобы он стал достаточно чистым для включения.

Besu удалил Astor вместе с Ropsten, Kiln и Shandong в версии 23.1.0, изменение приняли 2023-01-02. Его список изменений называет их устаревшими сетями, для которых теперь нужен файл генезиса, предоставленный пользователем ([Besu PR 4869](https://github.com/besu-eth/besu/pull/4869)). ECIP-1049 отозвали 2022-05-20, так и не доведя до Mainnet, а реестр ethereum-lists сейчас отводит chain ID 212 посторонней сети ([eip155-212](https://github.com/ethereum-lists/chains/blob/master/_data/chains/eip155-212.json)).
