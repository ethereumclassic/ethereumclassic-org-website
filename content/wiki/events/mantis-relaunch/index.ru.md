---
title: IOHK перезапускает Mantis
summary: 2020-12-09 IOHK выпустила новый кошелёк Mantis и Mantis v3.2.1, последний из трёх релизов возрождения, в которых отрабатывались прототипы чекпойнтов и казны для ETC.
aliases: [Возрождение Mantis]
caption: Клиент IOHK на Scala возвращается с чекпойнтами и казной.
translation: machine
---

[[iohk-mantis]] опубликовал v3.2.1 в 10:56 UTC 2020-12-09, «третий из трёхфазной серии релизов возрождения Mantis, в которых будет создан прототип казны и чекпойнтов для сети ETC» ([GitHub](https://github.com/input-output-hk/mantis/releases/tag/v.3.2.1)). Первая фаза, v3.0.0, вышла 2020-10-22 ([GitHub](https://github.com/input-output-hk/mantis/releases/tag/v3.0.0)).

В посте IOHK, написанном Niamh Ahern, перечислялись клиент, графический [[mantis-wallet-wallet]] для Mainnet, Sagano и Mordor, кран и обозреватель блоков, а читателей приглашали на презентацию на Crowdcast с «основным докладом Чарльза Хоскинсона». В посте описывались чекпойнты ([[ecip-1097]]), при которых «доверенная сторона может выбрать блок, на котором выпустить чекпойнт», и прототип казны ([[ecip-1098]]) ([IOHK](https://iohk.io/en/blog/posts/2020/12/09/the-new-mantis-bringing-security-and-stability-to-the-ethereum-classic-ecosystem-1/)).

> Предложение предусматривает распределять 80% существующих наград за майнинг майнерам, а 20% направлять в смарт-контракт прототипа казны.

Позже ECIP-1098 был отозван ([[ecip-1098-withdrawn]]). В 2025 году [[chippr-robotics]] форкнула код под названием [[fukuii]], в README которого говорится, что IOHK «создала Mantis как клиент на Scala для сети Ethereum Classic, а затем забросила его» ([GitHub](https://github.com/chippr-robotics/fukuii)).
