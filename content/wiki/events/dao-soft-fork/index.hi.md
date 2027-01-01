---
title: DAO सॉफ़्ट फ़ोर्क प्रस्तावित और रद्द
summary: 2016-06-24 को Geth 1.4.8 और Parity 1.2.0 ने माइनरों को DAO धन फ़्रीज़ करने वाले सॉफ़्ट फ़ोर्क पर वोट देने दिया, और 2016-06-28 को डिनायल ऑफ़ सर्विस खामी सामने आने के बाद ब्लॉक 1,800,000 पर वोट विफल रहा।
caption: माइनर DAO धन फ़्रीज़ करने पर वोट करते हैं, फिर DoS खामी के कारण इसे छोड़ देते हैं।
translation: machine
---

2016-06-24 को Péter Szilágyi ने "DAO Wars" कोडनाम वाले Geth 1.4.8 की घोषणा की और कहा कि Parity 1.2.0 में भी ऐसा ही तंत्र है। जिन माइनरों ने Geth को `--dao-soft-fork` के साथ चलाया, उन्होंने ब्लॉक गैस सीमा "Pi मिलियन की ओर" घटाई, और बाकी ने उसे 4.7 मिलियन पर रखा। अगर निर्णायक ब्लॉक 1800000 की गैस सीमा 4M या कम होती, तो अपडेटेड क्लाइंट सभी DAO के लिए धन जारी करने वाले DAO ट्रांज़ैक्शन रोक देते, और धन लौटाने की छूट केवल कुछ श्वेतसूचीबद्ध अकाउंट को रहती ([Ethereum Foundation](https://blog.ethereum.org/2016/06/24/dao-wars-youre-voice-soft-fork-dilemma))। Coinfox ने एक Reddit उपयोगकर्ता को उद्धृत किया जिसने कहा "यह संभव नहीं लगता कि इस चीज़ का ठीक से परीक्षण हुआ है" ([Coinfox](https://www.coinfox.info/news/5791-ethereum-launches-voting-on-the-dao-soft-fork-fix))।

2016-06-28 को Tjaden Hess, River Keefer और Emin Gün Sirer ने डिनायल ऑफ़ सर्विस हमले का एक रास्ता दिखाया। फ़ोर्क के तहत, किसी DAO को छूने वाले ट्रांज़ैक्शन "निष्पादन में विफल होंगे पर कोई गैस नहीं ली जाएगी" ([Hacking, Distributed](https://hackingdistributed.com/2016/06/28/ethereum-soft-fork-dos-vector/))। उसी दिन Felix Lange के एक सुरक्षा अलर्ट ने माइनरों से geth 1.4.7, या फ़्लैग के बिना 1.4.8 चलाने को कहा ([Ethereum Foundation](https://blog.ethereum.org/2016/06/28/security-alert-dos-vulnerability-in-the-soft-fork))। 2016-06-30 16:38 UTC को माइन हुए ब्लॉक 1,800,000 की गैस सीमा 4,712,388 है, इसलिए फ़ोर्क सक्रिय नहीं हुआ ([Blockscout](https://etc.blockscout.com/block/1800000))।

ethereumclassic.org की टाइमलाइन कहती है कि माइनर "जल्दी ही इसे इस्तेमाल न करने का फ़ैसला करते हैं", जिससे बचा विकल्प "एक विवादित हार्ड फ़ोर्क" ही रह गया ([ethereumclassic.org](https://ethereumclassic.org/knowledge/history/))। वही [[dao-fork]] बना।
