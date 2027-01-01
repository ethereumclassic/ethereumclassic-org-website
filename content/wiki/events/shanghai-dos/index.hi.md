---
title: Shanghai DoS हमले ETC तक पहुँचे
summary: 2016-09-22 से EXTCODESIZE जैसे कम कीमत वाले ऑपकोड का इस्तेमाल करने वाले स्पैम ट्रांज़ैक्शन ने पहले Ethereum, फिर ETC को धीमा किया, जब तक कि ETC ने 2016-10-25 को अपने पहले हार्ड फ़ोर्क में उनकी कीमत दोबारा तय नहीं की।
caption: सस्ते ऑपकोड का स्पैम दोनों चेन के नोड ठप करता है।
translation: machine
---

2016-09-22 को Ethereum Foundation के [[jeffrey-wilcke]] ने माइनरों से कहा, "नेटवर्क पर हमला हो रहा है।" हमले के ट्रांज़ैक्शन हर ब्लॉक में लगभग 50,000 बार EXTCODESIZE ऑपकोड बुलाते थे। इसमें गैस कम लगती थी पर नोड को डिस्क से स्टेट पढ़नी पड़ती थी, इसलिए कुछ ब्लॉक को प्रोसेस करने में बहुत समय लगा ([Ethereum Foundation](https://blog.ethereum.org/2016/09/22/ethereum-network-currently-undergoing-dos-attack))। [[christian-seberino]] ने लिखा कि हमले शंघाई के डेवलपर सम्मेलन के आसपास शुरू हुए और हफ़्तों चले, जिनमें EXTCODESIZE, EXTCODECOPY, BALANCE, SLOAD, CALL और SUICIDE जैसे कम कीमत वाले निर्देश इस्तेमाल हुए, और आख़िरकार ETC पर भी इसी तरह हमला हुआ ([ethereumclassic.org](https://ethereumclassic.org/blog/2016-10-13-denial-of-service))।

[[arvicco]] ने 2016-10-17 को लिखा कि पिछले हफ़्ते दोनों नेटवर्क "मुश्किल से इस्तेमाल लायक" रह गए थे। सिंक धीमा पड़ा और रुक गया, वैध ट्रांज़ैक्शन ब्लॉक के लिए लंबा इंतज़ार करते रहे, और Parity व Geth के फ़ुल नोड क्रैश हुए। क्लाइंट सुधार "बस इतना ही कर सकते" थे, इसलिए ETC को इन ऑपरेशन की कीमत दोबारा तय करने के लिए हार्ड फ़ोर्क चाहिए था, जबकि Ethereum ने अपने [[tangerine-whistle]] के लिए ब्लॉक 2,463,000 चुना ([ethereumclassic.org](https://ethereumclassic.org/blog/2016-10-17-gas-reprice-hard-fork))।

ETC का फ़ोर्क [[gas-reprice]] ब्लॉक 2,500,000 पर लागू हुआ, जो 2016-10-25 04:06 UTC पर माइन हुआ ([Blockscout](https://etc.blockscout.com/block/2500000))। प्रोजेक्ट ब्लॉग ने बताया कि कोई नेटस्प्लिट नहीं हुआ ([ethereumclassic.org](https://ethereumclassic.org/blog/2016-10-17-gas-reprice-hard-fork))।
