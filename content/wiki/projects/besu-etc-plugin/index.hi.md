---
summary: "Hyperledger Besu में Ethereum Classic प्रोटोकॉल के नियम जोड़ने वाला प्लगइन, जिससे Besu, ETC को सिंक और सत्यापित कर सके।"
translation: machine
---

Betc, Besu ETC Plugin है। यह Java में लिखे Ethereum क्लाइंट [Besu](https://github.com/hyperledger/besu) में Ethereum Classic और Mordor के नियम जोड़ता है। इसे ऐसे एक्सटेंशन पॉइंट चाहिए जो अपस्ट्रीम Besu में नहीं हैं, इसलिए इसके आर्काइव में [besu-etc/besu](https://github.com/besu-etc/besu) फ़ोर्क से बना Besu आता है।

संस्करण 26.6.1-etc 2026-07-03 को रिलीज़ हुआ और Spiral तक के नियम कवर करता है। यह Besu 26.6.1 पर बना है, जो Besu के प्रूफ़ ऑफ़ वर्क हटाने से पहले की आख़िरी शृंखला है। नए Besu पर प्लगइन का एक प्री-रिलीज़, अपनी प्रूफ़ ऑफ़ वर्क जाँच के साथ, उसी पेज पर है। इनमें से किसी में अभी Wasp ([ECIP-1132](https://ecips.ethereumclassic.org/ECIPs/ecip-1132)) का समर्थन नहीं है।
