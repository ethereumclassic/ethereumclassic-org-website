---
title: Mordor टेस्टनेट
summary: मुख्य Ethereum Classic टेस्टनेट, चेन ID 63 वाली प्रूफ़ ऑफ़ वर्क Etchash चेन, जिसे अक्तूबर 2019 में Morden, Kensington और Nazgul की जगह लेने के लिए लॉन्च किया गया।
translation: machine
---

Mordor की घोषणा 2019-10-04 को सभी ETC क्लाइंट द्वारा समर्थित, निष्पक्ष-लॉन्च वाले Ethash प्रूफ़ ऑफ़ वर्क टेस्टनेट के रूप में हुई, जिसे [[morden|Morden]], [[kensington|Kensington]] और [[nazgul|Nazgul]] टेस्टनेट की जगह लेनी थी ([लॉन्च पोस्ट](https://ethereumclassic.org/blog/2019-10-04-mordor-testnet-launch))। इसके जेनेसिस ब्लॉक की तारीख़ 2019-10-03 22:31 UTC है ([ब्लॉक 0](https://etc-mordor.blockscout.com/block/0))। मेननेट की तरह यह अब Etchash से माइन होता है, और ETC के अपग्रेड [[mainnet]] पर पहुँचने से पहले Mordor पर सक्रिय होते हैं।

इसका कॉइन Mordor Ether (METC) है, जो स्वयंसेवी फ़ॉसेट से मिलता है या Core-Geth में `geth --mordor --mine` से लोकल रूप से माइन किया जाता है ([टेस्टनेट गाइड](https://ethereumclassic.org/blog/2023-06-13-using-the-etc-testnet-mordor))। ETC Cooperative सार्वजनिक एंडपॉइंट `https://rpc.mordor.etccooperative.org` चलाता है, और [[0xrpc]], [[etc-network-info]], [[thirdweb]] और [[blockscout-api-rpc|Blockscout]] बिना कुंजी वाले एंडपॉइंट देते हैं। [[tatum]], [[swiftnodes]], [[getblock]] और [[routemesh]] मुफ़्त कुंजी या कड़ी रेट लिमिट के पीछे Mordor उपलब्ध कराते हैं। Blockscout एक [एक्सप्लोरर](https://etc-mordor.blockscout.com) चलाता है। ethereum-lists में सूचीबद्ध फ़ॉसेट [HebeSwap](https://easy.hebeswap.com/#/faucet) और [faucet.mordortest.net](https://faucet.mordortest.net) हैं। कॉन्फ़िगरेशन [github.com/mordortestnet](https://github.com/mordortestnet) पर है।

प्रूफ़ ऑफ़ अथॉरिटी वाला, अब बंद हो चुका [[kotti]] Mordor के साथ चलता था, जब तक Core-Geth ने जुलाई 2023 में उसे हटा नहीं दिया।
