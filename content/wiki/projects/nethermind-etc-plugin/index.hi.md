---
summary: "Nethermind क्लाइंट में ETC मेननेट (chain 61) और Mordor समर्थन जोड़ने वाला प्लगइन, जिसे --config classic से चलाया जाता है।"
translation: machine
---

Netc, Nethermind ETC Plugin है। यह C# में लिखे Ethereum क्लाइंट [Nethermind](https://github.com/NethermindEth/nethermind) को Ethereum Classic और Mordor के नियम सिखाता है। हर रिलीज़ अकेले प्लगइन के रूप में और Linux, macOS और Windows के लिए Nethermind के साथ बंडल के रूप में आता है।

संस्करण v2.3.0.2 2026-12-09 को रिलीज़ हुआ, जो Nethermind 2.3.0 पर बना है। यह ETC मेननेट पर सहमति की दो त्रुटियाँ ठीक करता है, और इसके नोट हर मेननेट नोड के लिए अपग्रेड की सलाह देते हैं। `classic` और `mordor` कॉन्फ़िगरेशन snap सिंक इस्तेमाल करते हैं और JSON-RPC को 127.0.0.1:8545 पर उपलब्ध कराते हैं।

माइनर `eth_getWork` और `eth_submitWork` से जुड़ते हैं। Wasp ([ECIP-1132](https://ecips.ethereumclassic.org/ECIPs/ecip-1132)) के नियम `forks/wasp` ब्रांच पर हैं और अभी किसी रिलीज़ में नहीं हैं। कमांड [PQAI पेज](/pqai/#nethermind-etc-plugin) पर हैं।
