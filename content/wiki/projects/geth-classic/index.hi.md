---
summary: "Diego LL का Go में लिखा ETC क्लाइंट, जो अपस्ट्रीम go-ethereum के साथ चलता है और नेटिव ETC मेननेट (--classic) व Mordor समर्थन जोड़ता है।"
translation: machine
---

Getc, यानी Go Ethereum Classic, [go-ethereum](https://github.com/ethereum/go-ethereum) का एक फ़ोर्क है, जो उसके मौजूदा रिलीज़ के साथ चलता है और Ethereum Classic और Mordor के नियम जोड़ता है। [[diego-ll]] इसे मेंटेन करते हैं, और [[core-geth]] को भी, जो एक पुराने go-ethereum पर आधारित है। 2016 से 2019 के Classic Geth रिलीज़ एक पहले के, अलग फ़ोर्क से आए थे।

संस्करण v1.17.12-etc.1 2026-12-23 को Linux, macOS और Windows के लिए रिलीज़ हुआ। यह माइनिंग करते समय 80 लाख की ब्लॉक गैस सीमा का लक्ष्य रखता है और `trace_` API जोड़ता है। सहमति के नियम नहीं बदले।

यह डिफ़ॉल्ट सेटिंग वाले Core-Geth की बनाई डेटा डायरेक्टरी को बिना नए सिंक के खोल लेता है, पर पहली बार चालू होने पर सहेजी गई सेटिंग दोबारा लिखता है, इसलिए पहले डायरेक्टरी का बैकअप लें। `--datadir` सेट करें, क्योंकि डिफ़ॉल्ट फ़ोल्डर वही है जो साधारण Geth इस्तेमाल करता है। Wasp ([ECIP-1132](https://ecips.ethereumclassic.org/ECIPs/ecip-1132)) के नियम `forks/wasp` ब्रांच पर हैं और अभी किसी रिलीज़ में नहीं हैं। कमांड [PQAI पेज](/pqai/#geth-classic) पर हैं।
