---
summary: Обновление ETC 2024 года, которое принесло изменения EVM из Shanghai, в том числе PUSH0, на блоке 19,250,000. На том же блоке отключили MESS.
caption: Изменения Shanghai. MESS отключается.
translation: machine
---

Spiral принёс в Ethereum Classic возможности обновления Shanghai из Ethereum, чтобы сохранить совместимость с Ethereum.

Объявление: [Spiral Upgrade Retrospective: Success](/blog/2024-02-23-spiral-upgrade-retrospective-success/).

Spiral активировался на блоке 19,250,000, добытом 2024-02-05 01:37 UTC, после испытаний в Mordor с блока 9,957,000. [[ecip-1109]] включает EIP-3651 («тёплый» COINBASE), EIP-3855 (PUSH0), EIP-3860 (ограничение initcode и учёт его газа) и EIP-6049 (уведомление об устаревании SELFDESTRUCT). Он не включает EIP-4399, поэтому в ETC опкод 0x44 по-прежнему возвращает сложность блока, и EIP-4895, потому что в ETC нет валидаторов. [[ecip-1110]] назначил на тот же блок отключение MESS, см. [[mess-off]].
