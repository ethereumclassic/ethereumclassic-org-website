---
title: Con la crescita del DAG gli Antminer E3 abbandonano ETC
summary: Dal 2020-02-21, quando ETC ha raggiunto l'epoca Ethash 328 con un DAG di circa 3,56 GB, l'Antminer E3 da 4 GB di Bitmain è sceso su ETC da circa 180 MH/s a 30 MH/s, fino al nuovo firmware del 2020-03-17.
caption: Il DAG supera i 4 GB di memoria dell'Antminer E3.
translation: machine
---

Venerdì 2020-02-21 [[2miners]] ha iniziato a ricevere segnalazioni di rig [[antminer-e3|Antminer E3]] rallentati sulla sua pool di ETC. Le macchine hanno prestazioni dichiarate di 180 MH/s, ma gli utenti vedevano 30 MH/s, e “tutte le pool di Ethereum Classic (ETC) nel mondo hanno segnalato lo stesso calo di hashrate”, mentre il mining di ETH non ne risentiva. ETC era all'epoca 328 ed ETH alla 318. L'assistenza di Bitmain ha risposto che il “miner E3 è una scheda video 4G” e che la sua “capacità DDR è arrivata al limite massimo” ([2Miners](https://2miners.com/blog/antminer-e3-stops-mining-ethereum-classic-just-over-a-month-remaining-for-ethereum/)). Con 30.000 blocchi per epoca, l'epoca 328 si è aperta al blocco 9.840.000, minato il 2020-02-21 alle 22:41 UTC ([Blockscout](https://etc.blockscout.com/block/9840000)). CoinGeek stimava il DAG di ETC a 3,56 GB, contro i 3,48 GB di Ethereum ([CoinGeek](https://coingeek.com/memory-limitations-prompt-bitmain-antminer-e3-to-halt-etc-support/)).

[[bitmain]] ha pubblicato un nuovo firmware il 2020-03-17, e 2Miners lo ha provato e ha constatato che l'E3 poteva di nuovo minare ETC ([2Miners](https://2miners.com/blog/antminer-e3-stops-mining-ethereum-classic-just-over-a-month-remaining-for-ethereum/)). Cointelegraph ha riferito che, secondo un post sul blog di Bitmain del 2020-03-30, il firmware estendeva l'uso della memoria DDR e portava l'altezza del blocco finale approssimativa dell'E3 a 11.400.000, mantenendolo su Ether fino all'incirca a ottobre 2020 ([Cointelegraph](https://cointelegraph.com/news/bitmains-antminer-e3-to-continue-mining-ether-with-new-update)).

Nel settembre 2020 [[ecip-1099]] ha proposto di raddoppiare la lunghezza dell'epoca da 30.000 a 60.000 blocchi perché “le GPU da 4GB stanno diventando obsolete”. Fissava l'attivazione sulla mainnet al blocco 11.700.000 ([ECIP-1099](https://ecips.ethereumclassic.org/ECIPs/ecip-1099)), l'aggiornamento [[thanos]].
