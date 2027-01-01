---
title: Шанхайские DoS-атаки доходят до ETC
summary: С 2016-09-22 спам-транзакции с недооценёнными опкодами вроде EXTCODESIZE замедляли Ethereum, а затем и ETC, пока ETC не пересмотрел их цену в своём первом хардфорке 2016-10-25.
caption: Спам дешёвыми опкодами тормозит узлы в обеих цепях.
translation: machine
---

2016-09-22 [[jeffrey-wilcke]] из Ethereum Foundation сообщил майнерам, что «сеть находится под атакой». Атакующие транзакции вызывали опкод EXTCODESIZE около 50,000 раз за блок. Он стоил мало газа, но заставлял узлы читать состояние с диска, поэтому обработка некоторых блоков занимала много времени ([Ethereum Foundation](https://blog.ethereum.org/2016/09/22/ethereum-network-currently-undergoing-dos-attack)). [[christian-seberino]] писал, что атаки начались примерно во время конференции разработчиков в Шанхае и продолжались неделями, используя недооценённые инструкции вроде EXTCODESIZE, EXTCODECOPY, BALANCE, SLOAD, CALL и SUICIDE, и что в итоге ETC атаковали тем же способом ([ethereumclassic.org](https://ethereumclassic.org/blog/2016-10-13-denial-of-service)).

[[arvicco]] написал 2016-10-17, что за прошедшую неделю обе сети сделали «едва пригодными к использованию». Синхронизация замедлялась и останавливалась, корректные транзакции долго ждали блока, а полные узлы Parity и Geth падали. Исправления в клиентах могли «сделать лишь немногое», поэтому ETC требовался хардфорк для пересмотра цен операций, а Ethereum выбрал для своего, [[tangerine-whistle]], блок 2,463,000 ([ethereumclassic.org](https://ethereumclassic.org/blog/2016-10-17-gas-reprice-hard-fork)).

Форк ETC, [[gas-reprice]], заработал на блоке 2,500,000, добытом 2016-10-25 в 04:06 UTC ([Blockscout](https://etc.blockscout.com/block/2500000)). Блог проекта сообщил, что разделения сети не произошло ([ethereumclassic.org](https://ethereumclassic.org/blog/2016-10-17-gas-reprice-hard-fork)).
