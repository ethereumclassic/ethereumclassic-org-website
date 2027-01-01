---
title: Тестовая сеть Nazgul
summary: Временная тестовая сеть на Ethash Proof of Work с августа 2019 года, которую вели совместно с Whiteblock для стресс-тестирования обновления Atlantis и заменили сетью Mordor в октябре того же года.
translation: machine
---

Nazgul был недолго существовавшей тестовой сетью на Proof of Work, созданной, чтобы нагрузить [[atlantis]] до его выхода в Mainnet. Её конфигурацию выложили в репозиторий [eth-classic/nazgul](https://github.com/eth-classic/nazgul) 2019-08-20, с Atlantis, активным с блока 0. [Публикация о запуске Mordor](https://ethereumclassic.org/blog/2019-10-04-mordor-testnet-launch) описывает её так.

> 2019 Genesis, Ethash Proof-of-Work, Görli Testnet Initiative и Whiteblock, стресс-тестирование `Atlantis`, временная тестовая сеть

Спецификации сети задают chain ID 1447 и network ID 88 ([спецификация для Parity](https://github.com/eth-classic/nazgul/blob/master/parity.json)). Для неё требовались Parity Ethereum 2.5.6, Geth Classic 6.0.8 или Multi-Geth 1.9.2. В отдельном репозитории хранится [снимок состояния сети](https://github.com/eth-classic/fork.nazgul.etc).

В октябре 2019 года репозиторий обновили, указав, что на смену пришла [[mordor]].
