---
title: Geth और Parity ने ETC के लिए बिल्ड जारी किए
summary: 2016-07-27 को go-ethereum के ethereumproject फ़ोर्क ने DAO कोड हटाकर Ethereum Classic 1.4.10 जारी किया, और 2016-07-31 को Parity 1.2.3 ने दोनों चेन पर नेटवर्क स्थिरता की समस्या ठीक की।
caption: ETC के लिए Geth 1.4.10 जारी होता है, और इसके बाद Parity 1.2.3 आता है।
translation: machine
---

2016-07-27 को 19:41 UTC पर go-ethereum के ethereumproject फ़ोर्क ने Ethereum Classic 1.4.10, टैग `6aaf5f3`, प्रकाशित किया, जो "Geth 1.4.10 का ऐसा बिल्ड था जो केवल Ethereum Classic नेटवर्क के लिए है"। इसमें से "सारा DAO कोड हटा दिया गया" था और इसे किसी अतिरिक्त फ़्लैग की ज़रूरत नहीं थी। यह पहले अलग हुए हैश को BadHash मैप में जोड़कर फ़ोर्क चेन से दूर रहता था, और चार स्वयंसेवक इसके बूटनोड चलाते थे। इसके बाद एक Classic Mist वॉलेट आना था ([GitHub](https://github.com/ethereumproject/go-ethereum/releases/tag/6aaf5f3))।

Ethcore ([[parity-technologies]]) ने 2016-07-16 को Parity 1.2.2 में [[dao-fork]] को डिफ़ॉल्ट रूप से चालू करके जारी किया था ([Parity changelog](https://github.com/openethereum/openethereum/blob/v2.0.0/docs/CHANGELOG-1.2.md))। CoinDesk ने 2016-07-24 को बताया कि Gavin Wood ने Twitter पर कहा था कि Ethcore, Parity के ऐसे संस्करण पर काम कर रहा है जो Ethereum Classic का समर्थन करेगा ([CoinDesk](http://www.coindesk.com/ethereum-hard-fork-creates-competing-currencies-support-ethereum-classic-rises/))। 2016-07-31 को पैच रिलीज़ के रूप में Parity 1.2.3 आया, जो "Ethereum HF और Ethereum classic दोनों चेन के लिए नेटवर्क स्थिरता की समस्याएँ दूर करता है" और जिसने ट्रेसिंग API बदला ([Parity changelog](https://github.com/openethereum/openethereum/blob/v2.0.0/docs/CHANGELOG-1.2.md), [GitHub](https://github.com/openethereum/openethereum/releases/tag/v1.2.3))।
