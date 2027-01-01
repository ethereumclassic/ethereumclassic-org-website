---
title: خلل في Geth يقسم سلسلة ETC
summary: في 2021-09-03 تسبب خلل الإجماع في go-ethereum، الذي كان قد قسم Ethereum قبل أسبوع، في انقسام Ethereum Classic، فبقيت عقد Core-Geth v1.12.0 غير المحدّثة ونحو 20% من معدل التجزئة على السلسلة الخطأ.
caption: استغلال ثغرة Geth يترك عقد Core-Geth غير المحدّثة على سلسلة الأقلية.
translation: machine
---

أدى خلل يُفسد الذاكرة في EVM الخاصة بـ Geth، وهو CVE-2021-39137، إلى أن تحسب العقد المعرضة جذر حالة مختلفا لمعاملة مصوغة خصيصا. واستُغل على Ethereum عند الكتلة 13107518، ففصل سلسلة أقلية ([تنبيه GitHub الأمني](https://github.com/advisories/GHSA-9856-9gg9-qcmq)) في 2021-08-27 ([AMBCrypto](https://ambcrypto.com/after-ethereum-it-was-ethereum-classics-turn-to-survive-the-geth-exploit/)). وأصدر [[core-geth|Core-Geth]] الإصلاح في اليوم نفسه ضمن v1.12.1، الذي "يصلح ثغرة أمنية حرجة في جميع الشبكات المدعومة" ([Core-Geth](https://github.com/etclabscore/core-geth/releases/tag/v1.12.1)). وقال طلب الدمج الخاص به إن التغيير "يصلح مشكلة EVM التي سببت انقسام الشبكة الرئيسية" ([Core-Geth](https://github.com/etclabscore/core-geth/pull/407)).

وفي 2021-09-03 وصل الاستغلال إلى Ethereum Classic. وكتب [[stevan-lohja|Stevan Lohja]] أن "~20% من معدل تجزئة الشبكة الرئيسية لـ ETC قد سقط"، ورجّح أن أصحابه معدّنون ومجمّعات على الإصدار غير المحدّث Core-Geth v1.12.0. وكان على مشغّلي Core-Geth الانتقال إلى v1.12.1 أو أحدث. أما مشغّلو Hyperledger Besu فلم يلزمهم ذلك، لأن "الثغرة خاصة بتوزيعات Go-Ethereum". وظلت [[blockscout|Blockscout]] و Ethercluster و [[expedition-explorer|Expedition]] على السلسلة الصحيحة، وقال تحديث للمنشور إن الشبكة "تعافت خلال 48 ساعة من نشر استغلال Geth" ([Stevan Lohja](https://medium.com/@stevanlohja/ethereum-classic-chain-split-announcement-sept-03-2021-e5168e752305)). وانخفض الإصدار اليومي إلى 20.3k ETC، وهو أدنى مستوى له في شهرين ([AMBCrypto](https://ambcrypto.com/after-ethereum-it-was-ethereum-classics-turn-to-survive-the-geth-exploit/)).
