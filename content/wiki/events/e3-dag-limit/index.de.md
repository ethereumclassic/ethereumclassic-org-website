---
title: Antminer E3 fallen bei ETC aus, während der DAG wächst
summary: Ab 2020-02-21, als ETC die Ethash-Epoche 328 mit einem DAG von etwa 3,56 GB erreichte, fiel Bitmains Antminer E3 mit 4 GB auf ETC von etwa 180 MH/s auf 30 MH/s, bis am 2020-03-17 neue Firmware erschien.
caption: Der DAG wächst über den 4-GB-Speicher des Antminer E3 hinaus.
translation: machine
---

[[2miners]] erhielt ab Freitag, dem 2020-02-21, Meldungen über langsame [[antminer-e3|Antminer E3]]-Rigs in seinem ETC-Pool. Die Geräte sind mit 180 MH/s angegeben, doch die Nutzer sahen 30 MH/s, und „alle Ethereum-Classic-(ETC-)Pools der Welt meldeten denselben Hashrate-Einbruch“, während das ETH-Mining nicht betroffen war. ETC war in Epoche 328, ETH in 318. Der Bitmain-Support antwortete, der „E3-Miner ist eine 4G-Grafikkarte“ und seine „DDR-Kapazität ist an der Obergrenze“ ([2Miners](https://2miners.com/blog/antminer-e3-stops-mining-ethereum-classic-just-over-a-month-remaining-for-ethereum/)). Bei 30.000 Blöcken je Epoche begann Epoche 328 bei Block 9,840,000, gemint am 2020-02-21 um 22:41 UTC ([Blockscout](https://etc.blockscout.com/block/9840000)). CoinGeek schätzte den ETC-DAG auf 3,56 GB, gegenüber 3,48 GB bei Ethereum ([CoinGeek](https://coingeek.com/memory-limitations-prompt-bitmain-antminer-e3-to-halt-etc-support/)).

[[bitmain]] veröffentlichte am 2020-03-17 neue Firmware, und 2Miners testete sie und stellte fest, dass der E3 wieder ETC minen konnte ([2Miners](https://2miners.com/blog/antminer-e3-stops-mining-ethereum-classic-just-over-a-month-remaining-for-ethereum/)). Cointelegraph berichtete, laut einem Bitmain-Blogbeitrag vom 2020-03-30 habe die Firmware die Nutzung des DDR-Speichers erweitert und dem E3 eine letzte ungefähre Blockhöhe von 11,400,000 gegeben, womit er bis etwa Oktober 2020 auf Ether blieb ([Cointelegraph](https://cointelegraph.com/news/bitmains-antminer-e3-to-continue-mining-ether-with-new-update)).

Im September 2020 schlug [[ecip-1099]] vor, die Epochenlänge von 30.000 auf 60.000 Blöcke zu verdoppeln, weil „4GB-GPUs obsolet werden“. Es setzte die Aktivierung im Mainnet bei Block 11,700,000 an ([ECIP-1099](https://ecips.ethereumclassic.org/ECIPs/ecip-1099)), das [[thanos]]-Upgrade.
