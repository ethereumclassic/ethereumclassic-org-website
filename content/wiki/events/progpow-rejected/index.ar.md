---
title: ETC ترفض ProgPoW
summary: توصلت مكالمة للمطورين الأساسيين في 2019-11-21 إلى إجماع تقريبي على رفض ECIP-1070 (ProgPoW)، بينما تُرك مقترح Keccak-256 (ECIP-1049) دون خلاصة.
caption: المطورون الأساسيون يرفضون ProgPoW ويتركون مسألة Keccak مفتوحة.
translation: machine
---

انعقدت المكالمة على Discord الخاص بـ ETC في الساعة 13:00 UTC يوم 2019-11-21 للمفاضلة بين ثلاثة خيارات، هي [[ecip-1049]] (SHA-3) و [[ecip-1070]] (ProgPoW) والإبقاء على Ethash. وبحسب المحضر، قال [[yaz-khoury|Yaz Khoury]] إنه "ينبغي أن نرسل إشارة واضحة إلى ETH وأن نرفضه". وقال Greg إن "عملاء المشروع الأصلي يتضمنونه، لذا ينبغي أن ننظر فيه على الأقل"، وقال Alex إن ProgPoW "يجب تعديله باستمرار، وهو ثغرة أمنية هائلة"، وطلب [[wei-tang|Wei]] "عملية مفتوحة تسمح به في المستقبل". وكانت النتيجة "إجماعا تقريبيا على رفضه، مع إمكانية إعادته إلى حالة المسودة إذا تبناه أحد". أما بشأن Keccak-256 فيسجل المحضر "لا خلاصة بعد" ([المسألة 174](https://github.com/ethereumclassic/ECIPs/issues/174)).

ودُمج طلب الدمج الذي قدّمه Khoury لوسم ECIP-1070 بأنه مرفوض في اليوم نفسه الساعة 17:13 UTC ([PR 193](https://github.com/ethereumclassic/ECIPs/pull/193)). واستشهدت AMBCrypto بمنشور مدونة سابق أثار فيه [[bob-summerwill|Bob Summerwill]] احتمال "دعاوى قضائية في المستقبل"، لأن المطورين المجهولين وراء IfDefElse لن يوقعوا اتفاقيات ترخيص المساهمين. وقال Terry Culver، الرئيس التنفيذي لـ [[etc-labs|ETC Labs]]، لـ AMBCrypto عبر البريد الإلكتروني إن "ETC لا تنظر في تغيير خوارزمية التعدين" ([AMBCrypto](https://eng.ambcrypto.com/ethereum-classic-rejects-progpow-while-sha-3-gains-majority-support/)).
