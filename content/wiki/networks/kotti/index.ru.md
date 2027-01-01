---
title: Тестовая сеть Kotti
summary: Закрытая тестовая сеть Ethereum Classic на Clique proof of authority, запущенная в 2018 году и удалённая из Core-Geth в июле 2023 года.
translation: machine
---

Kotti запустили в декабре 2018 года в рамках инициативы тестовой сети Görli ([eth-classic/kotti](https://github.com/eth-classic/kotti)). Она использовала Clique proof of authority и описывалась как первая кросс-клиентская PoA-сеть с поддержкой EVM ([публикация о запуске Mordor](https://ethereumclassic.org/blog/2019-10-04-mordor-testnet-launch)). Её монетой был Kotti Ether (KOT).

Хардфорки ETC активировались в Kotti до Mainnet, как и в другой тестовой сети ([[mordor]]). Core-Geth v1.12.4 назначил Mystique в Kotti на блок 5,578,000 в январе 2022 года ([примечания к релизу](https://github.com/etclabscore/core-geth/releases/tag/v1.12.4)).

Core-Geth v1.12.13 прекратил поддержку Kotti 2023-07-07 ([релиз](https://github.com/etclabscore/core-geth/releases/tag/v1.12.13), [PR 552](https://github.com/etclabscore/core-geth/pull/552)). Примечания к релизу отсылают тех, кто всё ещё синхронизирует эту сеть, к v1.12.12 или к v1.12.13 с импортированным генезисом Kotti. Реестр сетей ethereum-lists помечает сеть 6 как устаревшую и без RPC-эндпоинтов.
