---
title: Morden Classic टेस्टनेट
summary: 2015 का मूल Ethereum प्रूफ़ ऑफ़ वर्क टेस्टनेट, जिसे Classic पक्ष पर Morden Classic के रूप में चालू रखा गया और 2020 के Phoenix अपग्रेड के साथ जिसका सामुदायिक समर्थन बंद कर दिया गया।
aliases: [Morden, Morden Classic]
translation: machine
---

Morden वह प्रूफ़ ऑफ़ वर्क टेस्टनेट था जो 2015 में Ethereum के साथ लॉन्च हुआ और Ethash से माइन होता था। [Mordor लॉन्च पोस्ट](https://ethereumclassic.org/blog/2019-10-04-mordor-testnet-launch) इसका इतिहास संक्षेप में दर्ज करती है।

> 2015 में Ethereum के साथ जेनेसिस, Ethash प्रूफ़ ऑफ़ वर्क, 2016 में Starting Nonce `2**20` की समस्याएँ, 2017 में Ethereum Foundation ने इसे छोड़ दिया, 2017 Morden Classic

Ethereum Foundation के इसे छोड़ने के बाद Ethereum Classic क्लाइंट ने इसे Morden Classic के रूप में चालू रखा, चेन ID 62, नेटवर्क ID 2 और Morden Ether (TETC) नाम के कॉइन के साथ ([ethereum-lists](https://github.com/ethereum-lists/chains/blob/master/_data/chains/eip155-62.json))। Geth Classic इसे `geth --testnet` से और Parity Ethereum `parity --chain morden` से चलाता था। Multi-Geth ने इसका कभी समर्थन नहीं किया ([eth-classic/morden](https://github.com/eth-classic/morden))।

ETC के अपग्रेड मेननेट से पहले Morden पर चले। [[atlantis]] जुलाई 2019 में ब्लॉक 4,729,274 पर ([ECIP-1054](https://ecips.ethereumclassic.org/ECIPs/ecip-1054)) और [[agharta]] 2019-11-13 को ब्लॉक 5,000,381 पर सक्रिय हुआ ([ECIP-1056](https://ecips.ethereumclassic.org/ECIPs/ecip-1056))।

2019-10-04 को [[mordor]] का लॉन्च इसकी जगह लेने के लिए था। फिर [[ecip-1088]], यानी [[phoenix]] अपग्रेड ने समर्थन ख़त्म कर दिया।

> Geth Classic क्लाइंट और Morden टेस्टनेट, दोनों को अब समुदाय का समर्थन नहीं मिलेगा और उन्हें _Phoenix_ अपग्रेड नहीं मिलेंगे।

अक्तूबर 2021 में चेन को आर्काइव करना चाहने वालों के लिए दो बूटनोड प्रकाशित किए गए। README, OpenEthereum v3.2.6, Parity Ethereum v2.7.2 और Classic Geth v6.1.12 को ऐसे क्लाइंट बताता है जो अब भी इसका आख़िरी कॉन्फ़िगरेशन जानते हैं, और नोट करता है कि ग़ैर-शून्य starting nonce के कारण Geth, Multi-Geth और Core-Geth इसे सिंक नहीं कर पाते ([eth-classic/morden](https://github.com/eth-classic/morden))।
