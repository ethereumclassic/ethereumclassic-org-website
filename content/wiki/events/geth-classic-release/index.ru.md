---
title: Релиз Geth Classic
summary: 2026-07-04 вышла Geth Classic v1.17.3-etc.1, первый стабильный релиз нового клиента ETC, построенного как минимальный форк основной ветки go-ethereum на Proof of Work.
aliases: [Geth Classic v1.17.3-etc.1]
caption: Новый клиент ETC, форк основной ветки go-ethereum.
translation: machine
---

[[geth-classic]] v1.17.3-etc.1 опубликована 2026-07-04 в 22:35 UTC и стала первым релизом проекта без пометки предварительного. Предварительный релиз v1.16.8-etc.1 вышел 2026-03-31, а v1.17.4-etc.1 последовал 2026-08-02 ([релизы](https://github.com/go-ethereum-classic/go-ethereum-classic/releases)).

[[diego-ll]] представил клиент на созвоне [[community-call-55]] 2026-06-26. Он описал его как свежий форк основной ветки go-ethereum с «примерно девятью» коммитами поверх выбранного релиза, которые возвращают Proof of Work и особенности ETC, такие как монетарная политика и блоки активации хардфорков, причём эталоном служит [[core-geth]]. Код Proof of Work, удалённый из go-ethereum после The Merge, пришлось восстанавливать, чтобы он компилировался с современной архитектурой. Он сказал, что со временем core-geth можно было бы свернуть в пользу Geth Classic, но что он продолжит поддерживать core-geth и никого не будет заставлять переходить. Тестировалась односторонняя миграция базы данных из core-geth в Geth Classic ([Community Call 55](https://github.com/ethereumclassic/community-calls/blob/main/calls/20260626_055.md)).
