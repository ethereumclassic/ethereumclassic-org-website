---
title: Geth и Parity выпускают сборки для ETC
summary: 2016-07-27 форк go-ethereum от ethereumproject выпустил Ethereum Classic 1.4.10 с удалённым кодом DAO, а 2016-07-31 Parity 1.2.3 исправил проблемы стабильности сети в обеих цепях.
caption: Выходит Geth 1.4.10 для ETC, за ним следует Parity 1.2.3.
translation: machine
---

В 19:41 UTC 2016-07-27 форк go-ethereum от ethereumproject опубликовал Ethereum Classic 1.4.10, тег `6aaf5f3`, «сборку Geth 1.4.10, предназначенную исключительно для сети Ethereum Classic». В ней был «удалён весь код DAO», и дополнительные флаги не требовались. В сеть форка она не переходила благодаря тому, что первый расходящийся хеш добавили в таблицу BadHash, а её загрузочные узлы поддерживали четыре добровольца. Следом должен был выйти кошелёк Classic Mist ([GitHub](https://github.com/ethereumproject/go-ethereum/releases/tag/6aaf5f3)).

Ethcore ([[parity-technologies]]) выпустила [[dao-fork]] включённым по умолчанию в Parity 1.2.2 2016-07-16 ([список изменений Parity](https://github.com/openethereum/openethereum/blob/v2.0.0/docs/CHANGELOG-1.2.md)). CoinDesk сообщил 2016-07-24, что Гэвин Вуд написал в Twitter, что Ethcore работает над версией Parity с поддержкой Ethereum Classic ([CoinDesk](http://www.coindesk.com/ethereum-hard-fork-creates-competing-currencies-support-ethereum-classic-rises/)). 2016-07-31 вышел Parity 1.2.3, патч-релиз, который «устраняет проблемы стабильности сети как для цепи Ethereum HF, так и для цепи Ethereum classic» и меняет API трассировки ([список изменений Parity](https://github.com/openethereum/openethereum/blob/v2.0.0/docs/CHANGELOG-1.2.md), [GitHub](https://github.com/openethereum/openethereum/releases/tag/v1.2.3)).
