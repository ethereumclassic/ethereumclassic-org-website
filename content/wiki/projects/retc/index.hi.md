---
summary: "Ethereum Classic और Mordor के लिए Rust क्लाइंट, जो बिना बदले अपस्ट्रीम Reth पर बना है और जिसमें अपना प्रूफ़ ऑफ़ वर्क सिंक, माइनिंग और ETC नियम हैं।"
translation: machine
---

Retc, Rust में लिखे Ethereum क्लाइंट [Reth](https://github.com/paradigmxyz/reth) पर Ethereum Classic और Mordor चलाता है। Reth में प्रूफ़ ऑफ़ वर्क नहीं है, इसलिए Retc अपना सिंक, Etchash जाँच और माइनिंग लाता है और Reth का कोड बिना बदले रहने देता है। यह Apache 2.0 और MIT लाइसेंस के तहत उपलब्ध है।

प्रोजेक्ट इसे नया कोड बताता है, जिसे प्रायोगिक माना जाना चाहिए। इसका पहला रिलीज़, v0.1.0, 2026-12-31 को आया, जिसमें Linux और Apple silicon वाले Mac के लिए बाइनरी हैं। सोर्स से बनाने के लिए Rust 1.100 या नया चाहिए। इसमें snap सिंक नहीं है। नोड या तो जेनेसिस से पूरी चेन दोबारा चलाता है, या प्रोजेक्ट के प्रकाशित स्नैपशॉट से शुरू होता है, जिसे `retc download` से लिया जाता है।

माइनर `eth_getWork` और `eth_submitWork` से जुड़ते हैं। Wasp ([ECIP-1132](https://ecips.ethereumclassic.org/ECIPs/ecip-1132)) के नियम `forks/wasp` ब्रांच पर हैं। कमांड [PQAI पेज](/pqai/#retc) पर हैं।
