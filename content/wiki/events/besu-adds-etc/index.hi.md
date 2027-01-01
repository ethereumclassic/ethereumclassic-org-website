---
title: Hyperledger Besu ने ETC जोड़ा
summary: 2019-11-08 और 2019-11-15 के बीच Hyperledger Besu ने Ethereum Classic के लिए ChainSafe की चार पुल रिक्वेस्ट मर्ज कीं, जो 2019-11-20 को Besu 1.3.5 में जारी हुईं।
caption: Java क्लाइंट ChainSafe से ETC समर्थन मर्ज करता है।
translation: machine
---

2019-09-10 को [[bob-summerwill]] ने घोषणा की कि [[etc-cooperative]] "Hyperledger Besu कोडबेस में Ethereum Classic समर्थन लागू करने के लिए ChainSafe को धन दे रहा है" ([Bob Summerwill](https://medium.com/@bobsummerwill/etc-support-in-hyperledger-besu-d70551830a24))। कोड Edward Mack की ओर से [[chainsafe]] की ब्रांच पर आया। 2019-11-08 को मर्ज हुई PR 176 ने "classic नेटवर्क और kotti टेस्ट नेटवर्क के लिए कॉन्फ़िग पढ़ना" और DAO फ़ोर्क ब्लॉक के लिए एक पीयर वैलिडेटर जोड़ा ([PR 176](https://github.com/besu-eth/besu/pull/176))। इसके बाद ETC के फ़ोर्क आए। [[die-hard|DieHard]] (ECIP-1010 और ECIP-1015) 2019-11-12 को मर्ज हुआ ([PR 177](https://github.com/besu-eth/besu/pull/177)), ECIP-1017 मौद्रिक नीति वाला [[gotham]] 2019-11-13 को ([PR 178](https://github.com/besu-eth/besu/pull/178)) और [[atlantis]] 2019-11-15 को ([PR 179](https://github.com/besu-eth/besu/pull/179))।

2019-11-20 को प्रकाशित Besu 1.3.5 ने इन चारों को "edwardmack को धन्यवाद" के साथ सूचीबद्ध किया ([रिलीज़](https://github.com/besu-eth/besu/releases/tag/1.3.5))। [[donald-mcintyre]] ने बाद में लिखा कि "ETC Cooperative ने मास्टर Hyperledger Besu सॉफ़्टवेयर में ETC समर्थन के एकीकरण का खर्च उठाया, इसलिए यह Core Geth की तरह मास्टर का डाउनस्ट्रीम संस्करण नहीं है" ([ethereumclassic.org](https://ethereumclassic.org/blog/2023-01-10-hyperledger-besu-explained))।
