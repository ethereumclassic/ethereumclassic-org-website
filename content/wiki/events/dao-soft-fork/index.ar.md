---
title: طرح الانقسام اللين لـ DAO ثم التخلي عنه
summary: في 2016-06-24 أتاح Geth 1.4.8 و Parity 1.2.0 للمعدّنين التصويت على انقسام لين يجمد أموال DAO، وبعد ظهور ثغرة لحجب الخدمة في 2016-06-28 فشل التصويت عند الكتلة 1,800,000.
aliases: [الانقسام اللين DAO Wars]
caption: المعدّنون يصوتون على تجميد أموال DAO، ثم يتخلون عنه بسبب ثغرة DoS.
translation: machine
---

في 2016-06-24 أعلن Péter Szilágyi عن Geth 1.4.8، ذي الاسم الرمزي "DAO Wars"، وقال إن Parity 1.2.0 يحمل آلية مماثلة. فالمعدّنون الذين شغلوا Geth بالخيار `--dao-soft-fork` خفضوا حدود الغاز للكتلة "نحو Pi مليون"، وأبقاها الباقون عند 4.7 مليون. وإذا كان حد الغاز في الكتلة الفاصلة 1800000 يبلغ 4M أو أقل، فإن العملاء المحدَّثة ستحظر معاملات DAO التي تفرج عن الأموال، لجميع منظمات DAO، مع ترك بضعة حسابات مدرجة في قائمة بيضاء لإعادتها ([Ethereum Foundation](https://blog.ethereum.org/2016/06/24/dao-wars-youre-voice-soft-fork-dilemma)). ونقلت Coinfox عن مستخدم في Reddit قوله: "لا يبدو ممكنًا أن هذا الشيء قد اختُبر كما ينبغي" ([Coinfox](https://www.coinfox.info/news/5791-ethereum-launches-voting-on-the-dao-soft-fork-fix)).

وفي 2016-06-28 أظهر Tjaden Hess و River Keefer و Emin Gün Sirer طريقة لشن هجوم حجب الخدمة. ففي ظل الانقسام، المعاملات التي تمس أي DAO "سيفشل تنفيذها لكن لن يُتقاضى أي غاز" ([Hacking, Distributed](https://hackingdistributed.com/2016/06/28/ethereum-soft-fork-dos-vector/)). وفي اليوم نفسه طلب تنبيه أمني كتبه Felix Lange من المعدّنين تشغيل geth 1.4.7، أو 1.4.8 من دون ذلك الخيار ([Ethereum Foundation](https://blog.ethereum.org/2016/06/28/security-alert-dos-vulnerability-in-the-soft-fork)). أما الكتلة 1,800,000، التي عُدِّنت في 2016-06-30 الساعة 16:38 UTC، فحد الغاز فيها 4,712,388، ولذلك لم يُفعَّل الانقسام ([Blockscout](https://etc.blockscout.com/block/1800000)).

ويقول الخط الزمني في ethereumclassic.org إن المعدّنين "يقررون سريعًا عدم استخدامه"، ليبقى "انقسام صلب مثير للجدل" الخيار المتبقي ([ethereumclassic.org](https://ethereumclassic.org/knowledge/history/)). وقد صار ذلك [[dao-fork|انقسام DAO]].
