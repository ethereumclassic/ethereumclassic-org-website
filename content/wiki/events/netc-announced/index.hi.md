---
title: Netc की घोषणा
summary: 2026-03-06 को Community Call 47 में Netc प्रस्तुत किया गया, Diego LL का प्लगइन जो Nethermind क्लाइंट पर Ethereum Classic और Mordor चलाता है।
aliases: [Nethermind ETC प्लगइन की घोषणा]
caption: Nethermind पर ETC चलाने वाला प्लगइन।
translation: machine
---

Netc, [[nethermind-etc-plugin|Nethermind ETC Plugin]] का छोटा नाम है, जो [[nethermind]] क्लाइंट को Ethereum Classic और [[mordor]] के नियम सिखाता है। [[diego-ll]] 2026-03-06 को [[community-call-47]] में शामिल नहीं हो सके और उन्होंने एजेंडा के लिए एक अपडेट भेजा, जिसमें प्लगइन का परिचय था।

> ETC मेननेट और Mordor का समर्थन करने वाला पूरी तरह काम करता प्लगइन, जिसमें Ethash PoW, ECIP-1017 इनाम, लोकल/रिमोट माइनिंग और MESS आर्टिफ़िशियल फ़ाइनैलिटी है।

अपडेट ने इसे Besu के एक प्लगइन के साथ [मल्टी-क्लाइंट रणनीति](https://github.com/ethereumclassic/community-calls/blob/main/calls/20260306_047.md) के हिस्से के रूप में रखा। दोनों ETC के नियमों को क्लाइंट के अपने कोड से बाहर रखते हैं, ताकि ETC कम मेहनत से हर क्लाइंट के नए संस्करण अपना सके। इससे एक दिन पहले Besu ने अपने अंतर्निहित ETC समर्थन के बिना 26.2.0 रिलीज़ किया था ([[besu-drops-etc]])।

Netc नाम बाद में आया। [Community Call 65](https://github.com/ethereumclassic/community-calls/blob/main/calls/20261228_065.md) का एजेंडा Wasp devnet पर इस प्लगइन के लिए यह नाम इस्तेमाल करता है।
