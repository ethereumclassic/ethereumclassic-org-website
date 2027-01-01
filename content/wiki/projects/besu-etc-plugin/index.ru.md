---
summary: "Плагин, добавляющий в Hyperledger Besu правила протокола Ethereum Classic, чтобы Besu мог синхронизировать и проверять ETC."
aliases: [Besu ETC Plugin]
translation: machine
---

Betc это Besu ETC Plugin. Он добавляет правила Ethereum Classic и Mordor в [Besu](https://github.com/hyperledger/besu), клиент Ethereum, написанный на Java. Ему нужны точки расширения, которых нет в исходном Besu, поэтому в архивах поставляется Besu, собранный из форка [besu-etc/besu](https://github.com/besu-etc/besu).

Версия 26.6.1-etc вышла 2026-07-03 и охватывает правила до Spiral включительно. Она собрана на Besu 26.6.1, последней линейке перед тем, как Besu убрал Proof of Work. На той же странице есть пре-релиз плагина на более новом Besu со своими проверками Proof of Work. Ни в одном из них пока нет поддержки Wasp ([ECIP-1132](https://ecips.ethereumclassic.org/ECIPs/ecip-1132)).
