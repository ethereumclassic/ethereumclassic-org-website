---
title: Aztlán अपग्रेड छोड़ा गया
summary: EIP-2200 की समस्याओं से दोनों टेस्टनेट टूट जाने के बाद, 2020-02-26 को कोर डेवलपर कॉल में Aztlán, उसके Phoenix फ़िक्स और एक टेस्टनेट पैच को अस्वीकार करने और Phoenix को नए सिरे से लिखने पर सहमति बनी।
caption: EIP-2200 के बग Aztlán को डुबोते हैं और Phoenix नए सिरे से शुरू होता है।
translation: machine
---

Aztlán ([[ecip-1061]]) EIP-1884 के बिना EIP-2200 को ETC में लाया और [[mordor|Mordor]] व [[kotti|Kotti]] टेस्टनेट पर लागू हुआ। फिर फ़िक्स पर फ़िक्स जमा होने लगे। 2020-02-20 को [[meowsbits]] ने घटनाक्रम बताया। [[ecip-1078]] ने EIP-2200 की जगह EIP-1283 और EIP-1706 रखे, Greg का मानना था कि go-ethereum, Multi-Geth और Parity में EIP-2200 गलत ढंग से लागू हुआ था, क्लाइंट को पैच किया गया, और वह फ़िक्स "Kotti और Mordor को तोड़ देता", इसलिए [[ecip-1086]] ने टेस्टनेट के लिए एक छूट का प्रस्ताव रखा ([meowsbits](https://gist.github.com/meowsbits/ddf54e7cb225e7f89b3ed0b7d92b8a37))।

> तो अब, किसी को पक्के तौर पर पता नहीं है कि EIP2200 को असल में क्या करना था

2020-02-21 को [[talha-cross]] ने इन तीनों को "सुरक्षा और स्थिरता की चिंताओं के कारण अस्वीकार करने और नए सिरे से Phoenix प्रस्ताव लिखने की ओर बढ़ने के लिए" एक पुल रिक्वेस्ट खोली ([GitHub](https://github.com/ethereumclassic/ECIPs/pull/297))। कॉल 2020-02-26 को 13:00 UTC पर Discord पर हुई ([ethereumclassic.org](https://ethereumclassic.org/blog/2020-02-26-core-devs-call-phoenix-upgrade-from-scratch/))। उसके नोट्स में "aztlan (1061), phoenix fix (1078) और testnet fix (1086) को अस्वीकार करने पर सामान्य सहमति", [[ecip-1088]] को लास्ट कॉल में ले जाने पर मोटी सहमति, और टेस्टनेट को "agharta चेन पर वापस लौटाना" दर्ज है ([GitHub](https://github.com/ethereumclassic/ECIPs/issues/298))। [[yaz-khoury]] ने 15:16 UTC पर अस्वीकृति को मर्ज किया ([GitHub](https://github.com/ethereumclassic/ECIPs/pull/297))। नया [[phoenix]] फ़ोर्क बाद में मेननेट ब्लॉक 10,500,839 के लिए तय हुआ ([GitHub](https://github.com/ethereumclassic/ECIPs/issues/298))।
