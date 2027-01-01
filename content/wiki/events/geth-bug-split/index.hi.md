---
title: Geth बग से ETC चेन का विभाजन
summary: 2021-09-03 को go-ethereum के जिस सहमति बग ने एक हफ़्ता पहले Ethereum को विभाजित किया था, उसी ने Ethereum Classic को भी विभाजित कर दिया, जिससे बिना पैच वाले Core-Geth v1.12.0 नोड और लगभग 20% हैशरेट ग़लत चेन पर रह गए।
aliases: [CVE-2021-39137]
caption: Geth एक्सप्लॉइट से बिना पैच वाले Core-Geth नोड अल्पमत चेन पर रह गए।
translation: machine
---

Geth EVM के एक मेमोरी-करप्शन बग, CVE-2021-39137, के कारण प्रभावित नोड एक ख़ास तरह से बनाए गए ट्रांज़ैक्शन के लिए अलग स्टेट रूट निकालते थे। Ethereum पर ब्लॉक 13107518 पर इसका दुरुपयोग हुआ, जिससे एक अल्पमत चेन अलग हो गई ([GitHub advisory](https://github.com/advisories/GHSA-9856-9gg9-qcmq)), और यह 2021-08-27 को हुआ ([AMBCrypto](https://ambcrypto.com/after-ethereum-it-was-ethereum-classics-turn-to-survive-the-geth-exploit/))। [[core-geth]] ने उसी दिन v1.12.1 में सुधार जारी किया, जो "सभी समर्थित नेटवर्क के लिए एक गंभीर सुरक्षा खामी को ठीक करता है" ([Core-Geth](https://github.com/etclabscore/core-geth/releases/tag/v1.12.1))। इसके पुल रिक्वेस्ट में कहा गया कि यह बदलाव "EVM की उस समस्या को ठीक करता है जिससे मेननेट विभाजन हुआ" ([Core-Geth](https://github.com/etclabscore/core-geth/pull/407))।

2021-09-03 को यह एक्सप्लॉइट Ethereum Classic तक पहुँचा। [[stevan-lohja]] ने लिखा कि "ETC मेननेट हैशरेट का लगभग 20% अलग हो गया था", जिसे उन्होंने बिना पैच वाले Core-Geth v1.12.0 पर चल रहे माइनर और पूल माना। Core-Geth ऑपरेटरों को v1.12.1 या उसके बाद के संस्करण पर जाना पड़ा। Hyperledger Besu ऑपरेटरों को ऐसा नहीं करना पड़ा, क्योंकि "यह खामी केवल Go-Ethereum डिस्ट्रिब्यूशन में है"। [[blockscout]], Ethercluster और [[expedition-explorer]] सही चेन पर बने रहे, और पोस्ट के एक अपडेट में कहा गया कि नेटवर्क "Geth एक्सप्लॉइट के इस्तेमाल के बाद 48 घंटे में संभल गया" ([Stevan Lohja](https://medium.com/@stevanlohja/ethereum-classic-chain-split-announcement-sept-03-2021-e5168e752305))। दैनिक जारी होने वाली मात्रा घटकर 20.3k ETC रह गई, जो दो महीनों में सबसे कम थी ([AMBCrypto](https://ambcrypto.com/after-ethereum-it-was-ethereum-classics-turn-to-survive-the-geth-exploit/))।
