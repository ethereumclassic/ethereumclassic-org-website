---
title: Hyperledger Besu добавляет ETC
summary: С 2019-11-08 по 2019-11-15 Hyperledger Besu влил четыре pull request от ChainSafe для Ethereum Classic, вышедшие в Besu 1.3.5 2019-11-20.
caption: Java-клиент вливает поддержку ETC от ChainSafe.
translation: machine
---

2019-09-10 [[bob-summerwill]] объявил, что [[etc-cooperative]] «финансирует ChainSafe, чтобы та реализовала поддержку Ethereum Classic в кодовой базе Hyperledger Besu» ([Bob Summerwill](https://medium.com/@bobsummerwill/etc-support-in-hyperledger-besu-d70551830a24)). Код написал Эдвард Мак в ветках [[chainsafe]]. PR 176, влитый 2019-11-08, добавил «чтение конфигурации для сети classic и тестовой сети kotti» и проверку пиров по блоку форка DAO ([PR 176](https://github.com/besu-eth/besu/pull/176)). Затем последовали форки ETC. [[die-hard|DieHard]] (ECIP-1010 и ECIP-1015) влили 2019-11-12 ([PR 177](https://github.com/besu-eth/besu/pull/177)), [[gotham]] с монетарной политикой ECIP-1017 2019-11-13 ([PR 178](https://github.com/besu-eth/besu/pull/178)), а [[atlantis]] 2019-11-15 ([PR 179](https://github.com/besu-eth/besu/pull/179)).

В Besu 1.3.5, опубликованном 2019-11-20, все четыре перечислены с пометкой «спасибо edwardmack» ([релиз](https://github.com/besu-eth/besu/releases/tag/1.3.5)). [[donald-mcintyre]] позже писал, что «ETC Cooperative профинансировал интеграцию поддержки ETC в основную ветку Hyperledger Besu, поэтому это не производная от основной ветки версия, какой является Core Geth» ([ethereumclassic.org](https://ethereumclassic.org/blog/2023-01-10-hyperledger-besu-explained)).
