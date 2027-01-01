---
title: Clique प्रूफ़-ऑफ़-अथॉरिटी सहमति प्रोटोकॉल
summary: Clique प्रूफ़-ऑफ़-अथॉरिटी सहमति, जिसे 2019 में अलग-अलग क्लाइंट वाले ETC टेस्टनेट Kotti के लिए Ethereum के EIP-225 से अपनाया गया।
translation: machine
---

2017 में Ethereum के प्रूफ़ ऑफ़ वर्क टेस्टनेट Ropsten पर स्पैम हमलों के बाद Péter Szilágyi ने go-ethereum के लिए Clique को [EIP-225](https://github.com/ethereum/EIPs/issues/225) के रूप में लिखा। अधिकृत साइनर बारी-बारी से ब्लॉक सील करते हैं, और साइनर वोट देकर दूसरे साइनर जोड़ते या हटाते हैं। इसमें मौजूदा हेडर फ़ील्ड ही इस्तेमाल होते हैं, ताकि क्लाइंट इसे थोड़े कोड से जोड़ सकें।

[[talha-cross]] ने 2019-01-07 को इसे ECIP-1048 के रूप में "in preparation of the Kotti cross-client proof-of-authority testnet" (अलग-अलग क्लाइंट वाले प्रूफ़-ऑफ़-अथॉरिटी टेस्टनेट Kotti की तैयारी में) अपनाने के लिए [PR 7](https://github.com/ethereumclassic/ECIPs/pull/7) खोला। इसे 2019-01-14 को मर्ज किया गया और यह Final है। [[kotti|Kotti]] टेस्टनेट इसी पर चलता है।
