---
title: 14-й созвон основных разработчиков отправляет MESS на тестирование
summary: 2020-09-25 14-й созвон основных разработчиков перевёл ECBP-1100 (MESS) в статус active с тестовым блоком в Mordor, тогда как PirlGuard и VeriBlock пропустили, а объединённый майнинг с Bitcoin и чекпоинты обсудили.
aliases: [Core Devs Call 14]
caption: После недель созвонов о защите от атак MESS идёт в Mordor.
translation: machine
---

После атак августа 2020 года (среди них [[attack-2020-08-c]]) основные разработчики провели серию созвонов. На созвоне о казне 2020-08-13 в повестке было предложение IOHK о казне ([ethereumclassic.org](https://ethereumclassic.org/blog/2020-08-13-core-devs-call-treasury-discussions-initial/)). На созвонах 2020-08-20 и 2020-08-28 разбирали изменения алгоритма майнинга и другие предложения по атакам 51%. 2020-08-28 RandomX отклонили, предложения по Keccak256 и SHA3 перевели в статус last call, а чекпоинты ([[ecip-1097]]) пропустили, потому что IOHK не участвовала ([GitHub](https://github.com/ethereumclassic/ECIPs/issues/333)). [[etc-labs]] выдвинула собственный план из защитного майнинга и «системы арбитража финальности» под названием Permapoint ([The Block](https://www.theblock.co/news/business/2020-08-20-etc-labs-strategy-51-pct-attacks-75437)).

14-й созвон состоялся в 16:00 UTC 2020-09-25. Протокол опубликовал [[talha-cross]].

> ECBP 1100 продемонстрировали в тестовой сети «messnet», он переходит в статус «active» с номером блока в mordor для тестирования, решение по Mainnet зависит от хода тестирования, номера блока для Mainnet пока нет

PirlGuard ([[ecip-1092]]) «пропустили, никто не высказался в его пользу». VeriBlock ([[ecip-1094]]) отложили до презентации на следующей неделе. Объединённый майнинг с Bitcoin ([[ecip-1096]]) обсудили. Чекпоинты «требуют либо хардфорка, либо, как вариант, софтфорка, нам пришлось бы выбирать доверенные стороны для комитета» ([ethereumclassic.org](https://ethereumclassic.org/blog/2020-09-25-core-devs-call-51-attack-solutions/)). [[ecip-1099]] остался в статусе last call с новыми номерами блоков ([GitHub](https://github.com/ethereumclassic/ECIPs/issues/362)). MESS добрался до Mainnet 2020-10-11 ([[mess-on]]).
