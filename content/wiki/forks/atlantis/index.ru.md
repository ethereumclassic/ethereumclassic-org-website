---
summary: Обновление ETC 2019-09-12 на блоке 8,772,000, которое принесло изменения Spurious Dragon и Byzantium, в том числе REVERT, STATICCALL и коды статуса в квитанциях.
caption: Переносит изменения EVM из Byzantium.
translation: machine
---

Atlantis перенёс в Ethereum Classic оставшиеся изменения Spurious Dragon и Byzantium из Ethereum. Он активировался на блоке 8,772,000 2019-09-12 по спецификации [[ecip-1054]] от meowsbits.

Обновление включило десять EIP. Из Spurious Dragon пришли очистка дерева состояния (EIP-161) и ограничение размера кода контракта (EIP-170). Из Byzantium пришли опкоды `REVERT`, `RETURNDATASIZE`, `RETURNDATACOPY` и `STATICCALL`, прекомпиляции `alt_bn128` и модульного возведения в степень, коды статуса транзакций в квитанциях (EIP-658) и корректировка сложности с учётом дядей (EIP-100).

Возможности Constantinople намеренно оставили за бортом, чтобы эти изменения можно было проверить отдельно. Они пришли позже в [[agharta]]. До mainnet Atlantis прошёл через тестовые сети. Это были [[kensington|Kensington]] с блока 100, [[kotti]] с 716,617 и [[morden|Morden Classic]] с 4,729,274 в июне и июле 2019 года.

Объявление: [Atlantis Hard Fork Upgrade](/blog/2019-09-12-atlantis-hard-fork-upgrade/).
