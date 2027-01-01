---
title: Antminer E3 отваливаются от ETC по мере роста DAG
summary: С 2020-02-21, когда ETC достиг эпохи Ethash 328 с DAG около 3.56 GB, производительность 4-гигабайтного Antminer E3 от Bitmain на ETC упала с примерно 180 MH/s до 30 MH/s, пока 2020-03-17 не вышла новая прошивка.
caption: DAG перерастает 4 GB памяти Antminer E3.
translation: machine
---

[[2miners]] начал получать сообщения о медленной работе [[antminer-e3|Antminer E3]] на своём пуле ETC в пятницу 2020-02-21. Заявленная производительность машин составляет 180 MH/s, но пользователи видели 30 MH/s, и «все пулы Ethereum Classic (ETC) в мире сообщали о том же падении хешрейта», тогда как майнинг ETH не пострадал. ETC был на эпохе 328, а ETH на 318. Поддержка Bitmain ответила, что «майнер E3 это видеокарта на 4G» и что её «ёмкость DDR достигла верхнего предела» ([2Miners](https://2miners.com/blog/antminer-e3-stops-mining-ethereum-classic-just-over-a-month-remaining-for-ethereum/)). При 30,000 блоков в эпохе эпоха 328 началась с блока 9,840,000, добытого 2020-02-21 22:41 UTC ([Blockscout](https://etc.blockscout.com/block/9840000)). CoinGeek оценил размер DAG в ETC примерно в 3.56 GB против 3.48 GB в Ethereum ([CoinGeek](https://coingeek.com/memory-limitations-prompt-bitmain-antminer-e3-to-halt-etc-support/)).

[[bitmain]] выпустила новую прошивку 2020-03-17, и 2Miners проверил её и обнаружил, что E3 снова может майнить ETC ([2Miners](https://2miners.com/blog/antminer-e3-stops-mining-ethereum-classic-just-over-a-month-remaining-for-ethereum/)). Cointelegraph сообщил, что, согласно записи в блоге Bitmain от 2020-03-30, прошивка расширила использование памяти DDR и дала E3 окончательную примерную высоту блока 11,400,000, что позволяло ему оставаться на эфире примерно до октября 2020 года ([Cointelegraph](https://cointelegraph.com/news/bitmains-antminer-e3-to-continue-mining-ether-with-new-update)).

В сентябре 2020 года [[ecip-1099]] предложил удвоить длину эпохи с 30,000 до 60,000 блоков, поскольку «GPU на 4GB устаревают». Активацию в Mainnet он назначил на блок 11,700,000 ([ECIP-1099](https://ecips.ethereumclassic.org/ECIPs/ecip-1099)), это обновление [[thanos]].
