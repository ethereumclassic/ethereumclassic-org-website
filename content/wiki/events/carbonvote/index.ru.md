---
title: Carbonvote задаёт настройку хардфорка по умолчанию
summary: Голосование монетами Carbonvote, подсчитанное на блоке 1,894,000 2016-07-16, дало около 3.96 миллиона ETH за хардфорк DAO и 0.58 миллиона против, и Geth сделал форк настройкой по умолчанию.
aliases: [Carbonvote]
caption: Голосование монетами включает форк DAO по умолчанию.
translation: machine
---

2016-07-15 [[jeffrey-wilcke]] написал в блоге [[ethereum-foundation]], что «общественный инструмент carbonvote будет использован, чтобы задать для Geth вариант форка по умолчанию», а голоса подсчитают на блоке 1894000 ([Ethereum Foundation](https://blog.ethereum.org/2016/07/15/to-fork-or-not-to-fork/)). Форк должен был следовать спецификации Кристофа Йенча от 2016-07-14, по которой эфир The DAO и его дочерних DAO переносится в контракт для вывода средств на блоке 1920000 ([Slock.it](https://blog.slock.it/hard-fork-specification-24b889e70703)). Держатели голосовали, отправляя транзакцию на 0 ETH на адрес YES или NO, и учитывался весь эфир на адресе отправителя ([Carbonvote](http://www.carbonvote.com/)).

Блок 1894000 был добыт в 06:20 UTC 2016-07-16 ([Blockscout](https://etc.blockscout.com/block/1894000)). Carbonvote показывал 3,964,371 ETH за YES и 577,899 ETH за NO ([Carbonvote](http://www.carbonvote.com/)). По данным Википедии, явка составила 5.5% от предложения в 82,054,716 ETH, при этом 87% высказались за, а четверть голосов «за» пришла с одного адреса ([Википедия](https://en.wikipedia.org/wiki/Ethereum_Classic)). Geth 1.4.10, выпущенный в тот же день в 16:31 UTC, должен был «по умолчанию поддерживать форк согласно голосованию большинства», если выбор не был задан ([GitHub](https://github.com/ethereum/go-ethereum/releases/tag/v1.4.10)). В 17:03 UTC последовал Parity 1.2.2 с «включённым по умолчанию» хардфорком ([GitHub](https://github.com/openethereum/parity-ethereum/releases/tag/v1.2.2)).

В учредительной записи проекта ETC это голосование названо «старательно скрытым, в пользу форка», а результат истолкован так, что против выступают 19% держателей ([ethereumclassic.org](https://ethereumclassic.org/blog/2016-07-15-start-ethereum-classic-project/)). Четыре дня спустя форк был проведён как [[dao-fork]].
