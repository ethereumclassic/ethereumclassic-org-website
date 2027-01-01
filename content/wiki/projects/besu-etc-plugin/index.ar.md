---
summary: "إضافة تضيف قواعد بروتوكول Ethereum Classic إلى Hyperledger Besu، حتى يتمكن Besu من مزامنة ETC والتحقق منها."
aliases: [Besu ETC Plugin]
translation: machine
---

Betc هي إضافة Besu ETC Plugin. تضيف قواعد Ethereum Classic وMordor إلى [Besu](https://github.com/hyperledger/besu)، وهو عميل Ethereum مكتوب بلغة Java. وتحتاج إلى نقاط توسعة لا توجد في Besu الأصلي، ولذلك تحمل الأرشيفات نسخة Besu مبنية من تفريع [besu-etc/besu](https://github.com/besu-etc/besu).

صدر الإصدار 26.6.1-etc في 2026-07-03، ويغطي القواعد حتى Spiral. وهو مبني على Besu 26.6.1، آخر خط إصدارات قبل أن يزيل Besu إثبات العمل. وعلى الصفحة نفسها إصدار تمهيدي للإضافة على Besu أحدث، مع فحوص خاصة بها لإثبات العمل. ولا يدعم أي منهما Wasp ‏([ECIP-1132](https://ecips.ethereumclassic.org/ECIPs/ecip-1132)) بعد.
