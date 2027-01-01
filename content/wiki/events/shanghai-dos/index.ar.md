---
title: هجمات DoS من فترة شنغهاي تبلغ ETC
summary: منذ 2016-09-22 أبطأت معاملات مزعجة تستغل تعليمات مسعّرة بأقل من قيمتها، مثل EXTCODESIZE، شبكة Ethereum ثم ETC، إلى أن أعاد ETC تسعيرها في أول انقسام صلب له في 2016-10-25.
caption: الرسائل المزعجة على التعليمات الرخيصة تعطّل العقد على السلسلتين.
translation: machine
---

في 2016-09-22 أخبر [[jeffrey-wilcke|Jeffrey Wilcke]] من مؤسسة Ethereum المعدّنين بأن "الشبكة تتعرض للهجوم." وكانت معاملات الهجوم تستدعي تعليمة EXTCODESIZE نحو 50,000 مرة في كل كتلة. وكانت تكلف قليلا من الغاز لكنها تجبر العقد على قراءة الحالة من القرص، فاستغرقت معالجة بعض الكتل وقتا طويلا ([مؤسسة Ethereum](https://blog.ethereum.org/2016/09/22/ethereum-network-currently-undergoing-dos-attack)). وكتب [[christian-seberino|Christian Seberino]] أن الهجمات بدأت قرابة مؤتمر المطورين في شنغهاي واستمرت أسابيع، مستعملة تعليمات مسعّرة بأقل من قيمتها مثل EXTCODESIZE و EXTCODECOPY و BALANCE و SLOAD و CALL و SUICIDE، وأن ETC تعرض في النهاية للهجوم بالطريقة نفسها ([ethereumclassic.org](https://ethereumclassic.org/blog/2016-10-13-denial-of-service)).

وكتب [[arvicco|Arvicco]] في 2016-10-17 أن الشبكتين أصبحتا خلال الأسبوع السابق "بالكاد قابلتين للاستعمال". فقد تباطأت المزامنة وتوقفت، وانتظرت المعاملات الصحيحة طويلا قبل أن تدخل كتلة، وانهارت العقد الكاملة لـ Parity و Geth. ولم يكن في وسع إصلاحات العملاء أن "تفعل أكثر من ذلك"، فاحتاج ETC إلى انقسام صلب لإعادة تسعير العمليات، بينما اختارت Ethereum الكتلة 2,463,000 لانقسامها، [[tangerine-whistle|Tangerine Whistle]] ([ethereumclassic.org](https://ethereumclassic.org/blog/2016-10-17-gas-reprice-hard-fork)).

ودخل انقسام ETC، [[gas-reprice|Gas Reprice]]، حيز التنفيذ عند الكتلة 2,500,000، التي عُدّنت في 2016-10-25 الساعة 04:06 UTC ([Blockscout](https://etc.blockscout.com/block/2500000)). وأفادت مدونة المشروع بعدم حدوث أي انقسام في الشبكة ([ethereumclassic.org](https://ethereumclassic.org/blog/2016-10-17-gas-reprice-hard-fork)).
