---
title: Обновления EVM и протокола Spiral
summary: Мета-ECIP для хардфорка Spiral, который принёс в ETC изменения EVM из Shanghai, такие как PUSH0, на блоке 19,250,000 2024-02-05.
aliases: [ECIP-1109]
translation: machine
---

Christos Ziogas, [[diego-ll]] и [[meowsbits]] из [[etc-cooperative]] создали ECIP-1109 2023-05-10. Он принимает четыре EIP из обновления Ethereum [[shanghai]]. Это EIP-3651 (тёплый COINBASE), EIP-3855 (опкод PUSH0), EIP-3860 (ограничение размера и учёт газа для initcode) и EIP-6049 (уведомление об устаревании SELFDESTRUCT).

EIP-4399 (PREVRANDAO) и EIP-4895 (выводы из beacon chain) не включены, так как они зависят от Proof of Stake. В ETC опкод 0x44 по-прежнему возвращает сложность блока.

Mordor активировал изменения на блоке 9,957,000 в ноябре 2023 года. Mainnet последовал на блоке 19,250,000 2024-02-05 01:37 UTC, а релизом с поддержкой стал [[core-geth]] v1.12.17. На том же блоке по [[ecip-1110]] отключили MESS. Статус ECIP Final.
