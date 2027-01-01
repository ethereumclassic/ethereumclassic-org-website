---
title: Carbonvote يحدد الخيار الافتراضي للانقسام الصلب
summary: تصويت بالعملات عبر Carbonvote جرى فرزه عند الكتلة 1,894,000 في 2016-07-16 أحصى نحو 3.96 مليون ETH لصالح الانقسام الصلب لـ DAO و0.58 مليون ضده، فجعل Geth الانقسام خياره الافتراضي.
aliases: [Carbonvote]
caption: تصويت بالعملات يجعل انقسام DAO مفعّلًا افتراضيًا.
translation: machine
---

في 2016-07-15 كتب [[jeffrey-wilcke]] على مدونة [[ethereum-foundation]] أن "أداة المجتمع carbonvote ستُستخدم لتحديد خيار الانقسام الافتراضي في Geth"، على أن تُفرز الأصوات عند الكتلة 1894000 ([Ethereum Foundation](https://blog.ethereum.org/2016/07/15/to-fork-or-not-to-fork/)). وكان من المقرر أن يتبع الانقسام مواصفة Christoph Jentzsch المؤرخة في 2016-07-14، التي تنقل إيثر The DAO والمنظمات الفرعية المنبثقة عنها (child DAOs) إلى عقد سحب عند الكتلة 1920000 ([Slock.it](https://blog.slock.it/hard-fork-specification-24b889e70703)). وصوّت الحائزون بإرسال معاملة قيمتها 0 ETH إلى عنوان YES أو NO، واحتُسب كل الإيثر الموجود في العنوان المرسِل ([Carbonvote](http://www.carbonvote.com/)).

وعُدِّنت الكتلة 1894000 في الساعة 06:20 UTC من 2016-07-16 ([Blockscout](https://etc.blockscout.com/block/1894000)). وأظهر Carbonvote ما مقداره 3,964,371 ETH لـ YES و577,899 ETH لـ NO ([Carbonvote](http://www.carbonvote.com/)). وتقدّر Wikipedia نسبة المشاركة بـ 5.5% من المعروض البالغ 82,054,716 ETH، مع 87% مؤيدين، وربع أصوات التأييد من عنوان واحد ([Wikipedia](https://en.wikipedia.org/wiki/Ethereum_Classic)). أما Geth 1.4.10، الصادر في الساعة 16:31 UTC من ذلك اليوم، فكان "يدعم الانقسام افتراضيًا وفق تصويت الأغلبية" إذا لم يُحدد أي خيار ([GitHub](https://github.com/ethereum/go-ethereum/releases/tag/v1.4.10)). وتبعه Parity 1.2.2 في الساعة 17:03 UTC مع الانقسام الصلب "مفعّلًا افتراضيًا" ([GitHub](https://github.com/openethereum/parity-ethereum/releases/tag/v1.2.2)).

ووصف المنشور التأسيسي لمشروع ETC ذلك التصويت بأنه "مخفي بعناية ومؤيد للانقسام"، وقرأ النتيجة على أنها معارضة 19% من الحائزين ([ethereumclassic.org](https://ethereumclassic.org/blog/2016-07-15-start-ethereum-classic-project/)). ونُفذ الانقسام بعد أربعة أيام باسم [[dao-fork|انقسام DAO]].
