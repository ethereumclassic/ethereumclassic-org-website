---
title: أجهزة Antminer E3 تخرج من ETC مع نمو DAG
summary: منذ 2020-02-21، حين بلغت ETC الحقبة 328 من Ethash بحجم DAG يقارب 3.56 GB، تراجع أداء Antminer E3 من Bitmain ذي الذاكرة 4 GB من نحو 180 MH/s إلى 30 MH/s على ETC حتى صدور برنامج ثابت جديد في 2020-03-17.
caption: حجم DAG يتجاوز ذاكرة Antminer E3 البالغة 4 GB.
translation: machine
---

بدأ [[2miners]] يتلقى بلاغات عن بطء أجهزة [[antminer-e3|Antminer E3]] على مجمّعه لـ ETC يوم الجمعة 2020-02-21. فالأجهزة مقدّرة بـ 180 MH/s، لكن المستخدمين رأوا 30 MH/s، و"أبلغت جميع مجمّعات Ethereum Classic (ETC) في العالم عن الانخفاض نفسه في معدل التجزئة"، فيما لم يتأثر تعدين ETH. وكانت ETC عند الحقبة 328 و ETH عند 318. وردّ دعم Bitmain بأن "معدّن E3 بطاقة فيديو بسعة 4G" وأن "سعة DDR فيه قد بلغت الحد الأعلى" ([2Miners](https://2miners.com/blog/antminer-e3-stops-mining-ethereum-classic-just-over-a-month-remaining-for-ethereum/)). ولأن الحقبة 30,000 كتلة، بدأت الحقبة 328 عند الكتلة 9,840,000، التي عُدِّنت في 2020-02-21 الساعة 22:41 UTC ([Blockscout](https://etc.blockscout.com/block/9840000)). وقدّرت CoinGeek حجم DAG في ETC بنحو 3.56 GB، مقابل 3.48 GB في Ethereum ([CoinGeek](https://coingeek.com/memory-limitations-prompt-bitmain-antminer-e3-to-halt-etc-support/)).

وأصدرت [[bitmain]] برنامجًا ثابتًا جديدًا في 2020-03-17، واختبره 2Miners ووجد أن E3 يستطيع تعدين ETC من جديد ([2Miners](https://2miners.com/blog/antminer-e3-stops-mining-ethereum-classic-just-over-a-month-remaining-for-ethereum/)). وأفادت Cointelegraph بأن منشورًا على مدونة Bitmain بتاريخ 2020-03-30 ذكر أن البرنامج الثابت وسّع استخدام ذاكرة DDR ومنح E3 ارتفاع كتلة أخيرًا تقريبيًا قدره 11,400,000، ما يبقيه على الإيثر حتى أكتوبر 2020 تقريبًا ([Cointelegraph](https://cointelegraph.com/news/bitmains-antminer-e3-to-continue-mining-ether-with-new-update)).

وفي سبتمبر 2020 اقترح [[ecip-1099]] مضاعفة طول الحقبة من 30,000 إلى 60,000 كتلة لأن "بطاقات GPU بسعة 4GB في طريقها إلى التقادم". وحدد التفعيل على الشبكة الرئيسية عند الكتلة 11,700,000 ([ECIP-1099](https://ecips.ethereumclassic.org/ECIPs/ecip-1099))، وهي ترقية [[thanos]].
