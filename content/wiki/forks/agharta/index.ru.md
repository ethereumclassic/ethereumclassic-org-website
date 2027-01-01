---
summary: Обновление ETC 2020-01-12 на блоке 9,573,000, которое добавило опкоды CREATE2, EXTCODEHASH и побитовых сдвигов из Constantinople, без изменения SSTORE из EIP-1283.
caption: Изменения Constantinople, включая CREATE2.
translation: machine
---

Agharta перенёс в Ethereum Classic опкоды EVM из обновления Constantinople в Ethereum. Он активировался на блоке 9,573,000 2020-01-12 по спецификации [[ecip-1056]] от meowsbits и Wei Tang.

Обновление включило три EIP. EIP-145 добавляет инструкции побитового сдвига, EIP-1014 добавляет опкод `CREATE2`, а EIP-1052 добавляет `EXTCODEHASH`. В него вошло и изменение Petersburg из Ethereum, которое убрало учёт чистого газа `SSTORE` из EIP-1283 после того, как нашли проблему с повторным входом (reentrancy).

Первыми переключились тестовые сети. [[morden|Morden Classic]] перешла на блоке 5,000,381 2019-11-13, Mordor на 301,243 2019-11-20, а Kotti на 1,705,549 2019-12-11.

Объявление: [Agharta Hard Fork Upgrade](/blog/2020-01-11-agharta-hard-fork-upgrade/).
