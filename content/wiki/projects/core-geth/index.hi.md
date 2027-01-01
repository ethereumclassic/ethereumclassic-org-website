---
summary: Ethereum Classic और Mordor टेस्टनेट के लिए Go क्लाइंट, go-ethereum का एक डाउनस्ट्रीम जो अपस्ट्रीम रिलीज़ मर्ज करता है, जिसका रखरखाव Diego LL करते हैं।
translation: machine
---

Core-Geth, [go-ethereum](https://github.com/ethereum/go-ethereum) का एक डाउनस्ट्रीम है, जो अपस्ट्रीम का RPC, CLI और स्टोरेज ढाँचा बनाए रखते हुए Ethereum Classic, Mordor टेस्टनेट और दूसरी प्रूफ़ ऑफ़ वर्क चेन के लिए कॉन्फ़िगरेशन जोड़ता है। Ethereum Classic Core ने 2020-03-05 को go-ethereum के एक डिस्ट्रीब्यूशन के रूप में इसकी घोषणा की। 2020-05-21 को ETC Labs Core ने Parity से Core-Geth पर जाने वाले नोड संचालकों के लिए एक गाइड प्रकाशित की।

[[etc-cooperative]] ने 2021-12-22 को घोषणा की कि वह Core-Geth के विकास को फ़ंड कर रहा है। आज [[diego-ll]] इस क्लाइंट का रखरखाव करते हैं। रिलीज़ `etclabscore/core-geth` रिपॉज़िटरी से LGPL-3.0 के तहत आती हैं, जिनमें Linux, macOS, Windows और कई ARM टारगेट के बिल्ड होते हैं। लिखते समय नवीनतम रिलीज़ v1.12.23 है, जो 2026-08-14 को प्रकाशित हुई और go-ethereum की विलंबित p2p संदेश डिकोडिंग को बैकपोर्ट करती है।

क्लाइंट snap या full मोड में सिंक होता है और `--gcmode archive` के साथ पूरा इतिहास रखता है। [[ecip-1100]] का पाठ MESS के संदर्भ कार्यान्वयन के रूप में `etclabscore/core-geth` का उपयोग करता है।

Wasp ([ECIP-1132](https://ecips.ethereumclassic.org/ECIPs/ecip-1132)) पर काम `forks/wasp` ब्रांच पर है और 2026-12-28 तक किसी रिलीज़ में नहीं है। नेटवर्क के ज़्यादातर नोड Core-Geth चलाते हैं, और बाक़ी चार क्लाइंट के कमांड [PQAI पेज](/pqai/) पर हैं।
