---
summary: Клиент на Go для Ethereum Classic и тестовой сети Mordor, downstream-проект go-ethereum, который вливает выпуски upstream. Его поддерживает Diego LL.
translation: machine
---

Core-Geth это downstream-проект [go-ethereum](https://github.com/ethereum/go-ethereum), который сохраняет RPC, CLI и структуру хранилища upstream и добавляет настройки для Ethereum Classic, тестовой сети Mordor и других цепей на proof of work. Ethereum Classic Core объявил о нём 2020-03-05 как о дистрибутиве go-ethereum. 2020-05-21 ETC Labs Core опубликовал руководство для операторов узлов, переходящих с Parity на Core-Geth.

[[etc-cooperative]] объявил 2021-12-22, что финансирует разработку Core-Geth. Сегодня клиент поддерживает [[diego-ll]]. Выпуски выходят из репозитория `etclabscore/core-geth` под лицензией LGPL-3.0, со сборками для Linux, macOS, Windows и нескольких платформ ARM. Последний выпуск на момент написания это v1.12.23, опубликованный 2026-08-14, в который перенесено отложенное декодирование сообщений p2p из go-ethereum.

Клиент синхронизируется в режиме snap или full и хранит полную историю с `--gcmode archive`. Текст [[ecip-1100]] использует `etclabscore/core-geth` как эталонную реализацию MESS.

Работа над Wasp ([ECIP-1132](https://ecips.ethereumclassic.org/ECIPs/ecip-1132)) идёт в ветке `forks/wasp` и по состоянию на 2026-12-28 не вошла ни в один выпуск. Большинство узлов сети работают на Core-Geth, а команды для остальных четырёх клиентов есть на [странице PQAI](/pqai/).
