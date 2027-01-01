---
title: Les Antminer E3 décrochent d’ETC à mesure que le DAG grossit
summary: À partir du 2020-02-21, quand ETC a atteint l’epoch Ethash 328 avec un DAG d’environ 3.56 Go, l’Antminer E3 de 4 Go de Bitmain est tombé d’environ 180 MH/s à 30 MH/s sur ETC, jusqu’à un nouveau firmware le 2020-03-17.
caption: Le DAG dépasse les 4 Go de mémoire de l’Antminer E3.
translation: machine
---

[[2miners]] a commencé à recevoir des signalements de machines [[antminer-e3|Antminer E3]] lentes sur son pool ETC le vendredi 2020-02-21. Ces machines sont annoncées pour 180 MH/s, mais les utilisateurs constataient 30 MH/s, et « tous les pools Ethereum Classic (ETC) du monde signalaient la même chute de hashrate », tandis que le minage d’ETH n’était pas affecté. ETC en était à l’epoch 328 et ETH à la 318. Le support de Bitmain a répondu que « le mineur E3 est une carte vidéo 4G » et que sa « capacité DDR atteint la limite supérieure » ([2Miners](https://2miners.com/blog/antminer-e3-stops-mining-ethereum-classic-just-over-a-month-remaining-for-ethereum/)). Avec 30,000 blocs par epoch, l’epoch 328 a commencé au bloc 9,840,000, miné le 2020-02-21 à 22:41 UTC ([Blockscout](https://etc.blockscout.com/block/9840000)). CoinGeek estimait le DAG d’ETC à 3.56 Go, contre 3.48 Go sur Ethereum ([CoinGeek](https://coingeek.com/memory-limitations-prompt-bitmain-antminer-e3-to-halt-etc-support/)).

[[bitmain]] a publié un nouveau firmware le 2020-03-17, que 2Miners a testé, constatant que l’E3 pouvait de nouveau miner ETC ([2Miners](https://2miners.com/blog/antminer-e3-stops-mining-ethereum-classic-just-over-a-month-remaining-for-ethereum/)). Cointelegraph a rapporté qu’un article de blog de Bitmain du 2020-03-30 indiquait que le firmware étendait l’utilisation de la mémoire DDR et donnait à l’E3 une hauteur de bloc finale approximative de 11,400,000, ce qui le maintenait sur l’Ether jusqu’à environ octobre 2020 ([Cointelegraph](https://cointelegraph.com/news/bitmains-antminer-e3-to-continue-mining-ether-with-new-update)).

En septembre 2020, la proposition [[ecip-1099]] a proposé de doubler la durée d’une epoch, de 30,000 à 60,000 blocs, parce que « les GPU de 4 Go deviennent obsolètes ». Elle fixait l’activation sur le mainnet au bloc 11,700,000 ([ECIP-1099](https://ecips.ethereumclassic.org/ECIPs/ecip-1099)), la mise à niveau [[thanos]].
