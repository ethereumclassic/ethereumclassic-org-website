---
title: Тестовая сеть Kensington
summary: Недолго существовавшая тестовая сеть на Ethash Proof of Work с июня 2019 года, созданная для проверки обновления Atlantis на разных клиентах и заменённая сетью Mordor в октябре того же года.
translation: machine
---

Kensington был временной тестовой сетью на Proof of Work для проверки [[atlantis]] перед Mainnet. Файлы её конфигурации загрузили в репозиторий [eth-classic/kensington](https://github.com/eth-classic/kensington) 2019-06-04, с Atlantis на блоке 100 ([ECIP-1054](https://ecips.ethereumclassic.org/ECIPs/ecip-1054)).

[Публикация о запуске Mordor](https://ethereumclassic.org/blog/2019-10-04-mordor-testnet-launch) описывает её так.

> 2019 Genesis, Ethash Proof-of-Work, Görli Testnet Initiative и ChainSafe, разовое тестирование `Atlantis`, Morden - Starting Nonce = Kensington, поддержка всех клиентов

Файлы генезиса задают chain ID 1337 и network ID 88 ([генезис Multi-Geth](https://github.com/eth-classic/kensington/blob/master/mgeth.json)). Chain ID 1337 также используется по умолчанию в нескольких локальных сетях для разработки, поэтому кошелёк, где Kensington всё ещё сохранён, будет путать их. Подключиться к ней могли Parity Ethereum 2.4.7, Geth Classic 6.0.6 и Multi-Geth 1.9.1 или новее.

В октябре 2019 года репозиторий обновили, указав, что на смену пришла [[mordor]].
