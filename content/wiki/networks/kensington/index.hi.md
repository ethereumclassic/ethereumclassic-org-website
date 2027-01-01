---
title: Kensington टेस्टनेट
summary: जून 2019 का एक अल्पकालिक Ethash प्रूफ़ ऑफ़ वर्क टेस्टनेट, जिसे अलग-अलग क्लाइंट में Atlantis अपग्रेड आज़माने के लिए बनाया गया और उसी अक्तूबर में Mordor ने उसकी जगह ली।
translation: machine
---

Kensington, मेननेट से पहले [[atlantis]] आज़माने के लिए एक अस्थायी प्रूफ़ ऑफ़ वर्क टेस्टनेट था। इसकी कॉन्फ़िगरेशन फ़ाइलें 2019-06-04 को [eth-classic/kensington](https://github.com/eth-classic/kensington) रिपॉज़िटरी में डाली गईं, जिनमें Atlantis ब्लॉक 100 पर तय था ([ECIP-1054](https://ecips.ethereumclassic.org/ECIPs/ecip-1054))।

[Mordor लॉन्च पोस्ट](https://ethereumclassic.org/blog/2019-10-04-mordor-testnet-launch) इसे इस तरह सूचीबद्ध करती है।

> 2019 जेनेसिस, Ethash प्रूफ़ ऑफ़ वर्क, Görli Testnet Initiative और ChainSafe, `Atlantis` की एड-हॉक जाँच, Morden - Starting Nonce = Kensington, सभी क्लाइंट का समर्थन

जेनेसिस फ़ाइलें चेन ID 1337 और नेटवर्क ID 88 देती हैं ([Multi-Geth जेनेसिस](https://github.com/eth-classic/kensington/blob/master/mgeth.json))। चेन ID 1337 कई लोकल डेवलपमेंट चेन का डिफ़ॉल्ट भी है, इसलिए जिस वॉलेट में अब भी Kensington सेव है वह दोनों को आपस में उलझा देगा। Parity Ethereum 2.4.7, Geth Classic 6.0.6 और Multi-Geth 1.9.1 या उसके बाद के संस्करण इससे जुड़ सकते थे।

अक्तूबर 2019 में रिपॉज़िटरी को यह बताने के लिए अपडेट किया गया कि [[mordor]] ने इसकी जगह ले ली है।
