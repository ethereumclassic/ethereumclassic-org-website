---
title: DAG बढ़ने से Antminer E3 ETC से बाहर
summary: 2020-02-21 से, जब ETC लगभग 3.56 GB के DAG के साथ Ethash epoch 328 पर पहुँचा, Bitmain का 4 GB वाला Antminer E3 ETC पर लगभग 180 MH/s से गिरकर 30 MH/s पर आ गया, और 2020-03-17 को नया फ़र्मवेयर आने तक ऐसा ही रहा।
caption: DAG, Antminer E3 की 4 GB मेमोरी से बड़ा हो जाता है।
translation: machine
---

[[2miners]] को शुक्रवार 2020-02-21 को अपने ETC पूल पर धीमे [[antminer-e3|Antminer E3]] रिग की शिकायतें मिलने लगीं। ये मशीनें 180 MH/s के लिए रेट की गई हैं, पर उपयोगकर्ताओं को 30 MH/s दिखा, और "दुनिया के सभी Ethereum Classic (ETC) पूल ने वही हैशरेट गिरावट बताई", जबकि ETH माइनिंग पर असर नहीं पड़ा। ETC epoch 328 पर था और ETH 318 पर। Bitmain सपोर्ट ने जवाब दिया कि "E3 माइनर एक 4G वीडियो कार्ड है" और उसकी "DDR क्षमता ऊपरी सीमा तक पहुँच चुकी है" ([2Miners](https://2miners.com/blog/antminer-e3-stops-mining-ethereum-classic-just-over-a-month-remaining-for-ethereum/))। एक epoch में 30,000 ब्लॉक के साथ, epoch 328 ब्लॉक 9,840,000 पर शुरू हुआ, जो 2020-02-21 22:41 UTC को माइन हुआ ([Blockscout](https://etc.blockscout.com/block/9840000))। CoinGeek के अनुसार ETC का DAG अनुमानित 3.56 GB था, जबकि Ethereum पर 3.48 GB ([CoinGeek](https://coingeek.com/memory-limitations-prompt-bitmain-antminer-e3-to-halt-etc-support/))।

[[bitmain]] ने 2020-03-17 को नया फ़र्मवेयर जारी किया, और 2Miners ने उसे परखकर पाया कि E3 फिर से ETC माइन कर सकता है ([2Miners](https://2miners.com/blog/antminer-e3-stops-mining-ethereum-classic-just-over-a-month-remaining-for-ethereum/))। Cointelegraph के अनुसार Bitmain की 2020-03-30 की एक ब्लॉग पोस्ट में कहा गया कि फ़र्मवेयर ने DDR मेमोरी का इस्तेमाल बढ़ाया और E3 को अंतिम अनुमानित ब्लॉक ऊँचाई 11,400,000 दी, जिससे वह लगभग अक्तूबर 2020 तक Ether पर बना रह सके ([Cointelegraph](https://cointelegraph.com/news/bitmains-antminer-e3-to-continue-mining-ether-with-new-update))।

सितंबर 2020 में [[ecip-1099]] ने epoch की लंबाई 30,000 से दोगुनी करके 60,000 ब्लॉक करने का प्रस्ताव रखा क्योंकि "4GB GPU बेकार होते जा रहे हैं"। इसने मेननेट सक्रियण ब्लॉक 11,700,000 पर तय किया ([ECIP-1099](https://ecips.ethereumclassic.org/ECIPs/ecip-1099)), यही [[thanos]] अपग्रेड था।
