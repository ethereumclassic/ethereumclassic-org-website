---
title: Antminer E3's vallen weg op ETC doordat de DAG groeit
summary: Vanaf 2020-02-21, toen ETC Ethash-epoch 328 bereikte met een DAG van ongeveer 3,56 GB, zakte Bitmains Antminer E3 met 4 GB op ETC van ongeveer 180 MH/s naar 30 MH/s, tot nieuwe firmware op 2020-03-17.
caption: De DAG groeit de 4 GB geheugen van de Antminer E3 boven het hoofd.
translation: machine
---

[[2miners]] kreeg op vrijdag 2020-02-21 de eerste meldingen van trage [[antminer-e3|Antminer E3]]-rigs op zijn ETC-pool. De machines hebben volgens de specificaties 180 MH/s, maar gebruikers zagen 30 MH/s, en "alle Ethereum Classic (ETC)-pools ter wereld meldden dezelfde daling van de hashrate", terwijl het minen van ETH niet was geraakt. ETC zat in epoch 328 en ETH in 318. Bitmain-support antwoordde dat de "E3-miner een 4G-videokaart is" en dat de "DDR-capaciteit tot aan de bovengrens" zit ([2Miners](https://2miners.com/blog/antminer-e3-stops-mining-ethereum-classic-just-over-a-month-remaining-for-ethereum/)). Met 30,000 blokken per epoch begon epoch 328 bij blok 9,840,000, gemined op 2020-02-21 om 22:41 UTC ([Blockscout](https://etc.blockscout.com/block/9840000)). CoinGeek schatte de DAG van ETC op ongeveer 3,56 GB, tegenover 3,48 GB bij Ethereum ([CoinGeek](https://coingeek.com/memory-limitations-prompt-bitmain-antminer-e3-to-halt-etc-support/)).

[[bitmain]] bracht op 2020-03-17 nieuwe firmware uit, en 2Miners testte die en constateerde dat de E3 weer ETC kon minen ([2Miners](https://2miners.com/blog/antminer-e3-stops-mining-ethereum-classic-just-over-a-month-remaining-for-ethereum/)). Cointelegraph meldde dat volgens een blogpost van Bitmain van 2020-03-30 de firmware het gebruik van DDR-geheugen uitbreidde en de E3 een geschatte laatste blokhoogte van 11,400,000 gaf, waarmee hij tot ongeveer oktober 2020 op Ether kon blijven ([Cointelegraph](https://cointelegraph.com/news/bitmains-antminer-e3-to-continue-mining-ether-with-new-update)).

In september 2020 stelde [[ecip-1099]] voor de epochlengte te verdubbelen van 30,000 naar 60,000 blokken omdat "4GB-GPU's verouderd raken". De ECIP legde de activering op mainnet vast op blok 11,700,000 ([ECIP-1099](https://ecips.ethereumclassic.org/ECIPs/ecip-1099)), de [[thanos]]-upgrade.
