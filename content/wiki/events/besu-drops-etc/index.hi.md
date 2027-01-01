---
title: Besu ने Ethereum Classic का समर्थन हटाया
summary: 2026-03-05 को जारी Besu 26.2.0 ने Ethereum Classic और Mordor का समर्थन हटा दिया, जबकि इससे पहले 2025-12-12 को 25.12.0 ने इसे प्रूफ़ ऑफ़ वर्क के साथ डेप्रिकेट कर दिया था।
caption: Besu 26.2.0 Classic और Mordor का समर्थन हटाता है।
translation: machine
---

Besu के मेंटेनरों ने 2024-09-24 को घोषणा की कि प्रूफ़ ऑफ़ वर्क सहमति को "सुव्यवस्थित करने और डेप्रिकेट करने का लक्ष्य" है, और जो इसे रखना चाहते थे उन्हें एक प्लगइन की सलाह दी, हालाँकि "इन प्लगइन को बनाने की कोई प्रतिबद्धता नहीं" जताई ([LF Decentralized Trust](https://www.lfdecentralizedtrust.org/blog/sunsetting-tessera-and-simplifying-hyperledger-besu))। 2025-11-18 को एक इश्यू में ETC मेननेट (नेटवर्क ID 61) और Mordor (नेटवर्क ID 7) को हटाने की योजना रखी गई, यह मानते हुए कि "कोई भी उपयोगकर्ता Ethereum Classic नेटवर्क के लिए Besu पर निर्भर नहीं है" ([issue 9460](https://github.com/besu-eth/besu/issues/9460))। 2025-12-12 की रिलीज़ 25.12.0 ने Classic और Mordor समर्थन को डेप्रिकेटेड चिह्नित किया ([25.12.0](https://github.com/besu-eth/besu/releases/tag/25.12.0))।

हटाने का बदलाव 2026-02-09 को पुल रिक्वेस्ट 9671 में मर्ज हुआ ([PR 9671](https://github.com/besu-eth/besu/pull/9671))। Besu 26.2.0 ने इसे 2026-03-05 को जारी किया और ब्रेकिंग बदलावों के तहत लिखा कि "Besu में ETC Classic समर्थन हटा दिया गया है। इसमें Mordor और Spiral सहित ETC से जुड़े सभी हार्ड फ़ोर्क शामिल हैं" ([26.2.0](https://github.com/besu-eth/besu/releases/tag/26.2.0))। Besu में 2019 से ETC मौजूद था ([[besu-adds-etc]])।

Besu के लिए ETC समर्थन [[besu-etc-plugin]] में जारी रहा, एक प्लगइन जिसकी पहली स्थिर रिलीज़, 26.6.1-etc, Besu 26.6.1 पर आधारित होकर 2026-07-03 को आई ([besu-etc-plugin](https://github.com/besu-etc/besu-etc-plugin/releases/tag/26.6.1-etc))।
