---
title: شبكة الاختبار Astor
summary: شبكة اختبار تجريبية لإثبات العمل بـ Keccak-256، وهو تغيير التعدين المقترح في ECIP-1049، بمعرّف السلسلة 212 في Hyperledger Besu من 2021 حتى أسقطها Besu في 2023.
translation: machine
---

كانت Astor شبكة اختبار للتعدين بـ Keccak-256 (‏SHA3) بدلًا من Ethash، وهو التغيير الذي يقترحه [[ecip-1049]]. ويدرجها [منشور إطلاق Mordor](https://ethereumclassic.org/blog/2019-10-04-mordor-testnet-launch) ضمن شبكات اختبار ETC لعام 2019.

> "كتلة تكوين 2019، إثبات عمل SHA3، دون دعم من برامج العملاء، شبكة اختبار تجريبية"

أضاف Hyperledger Besu إعدادات Astor في 2021-03-14 بمعرّف السلسلة 212 مع تفعيل ECIP-1049 من كتلة التكوين ([Besu PR 2017](https://github.com/besu-eth/besu/pull/2017)). وحمل طلب سحب في Core-Geth خاص بالتعدين بـ Keccak إعدادات Astor بمعرّف الشبكة ومعرّف السلسلة 212، وأُغلق دون دمجه ([Core-Geth PR 369](https://github.com/etclabscore/core-geth/pull/369)). وتذكر ملاحظات مكالمة المطورين الأساسيين في 2022-02-23 أن العمل كان على هذه الحال.

> "دعم Astor مدمج بالفعل في Besu. وهناك طلب سحب لـ core-Geth (وقد عُدّنت كتل بنجاح على Astor)، لكنه يحتاج إلى بعض إعادة الهيكلة ليصبح نظيفًا بما يكفي للدمج."

أزال Besu شبكة Astor مع Ropsten وKiln وShandong في الإصدار 23.1.0، المدمج في 2023-01-02. ويصفها سجل تغييراته بأنها شبكات مهملة تحتاج الآن إلى ملف تكوين يقدمه المستخدم ([Besu PR 4869](https://github.com/besu-eth/besu/pull/4869)). وسُحب ECIP-1049 في 2022-05-20 دون أن يصل إلى الشبكة الرئيسية، ويمنح سجل ethereum-lists الآن معرّف السلسلة 212 لشبكة أخرى لا صلة لها بـ Astor ([eip155-212](https://github.com/ethereum-lists/chains/blob/master/_data/chains/eip155-212.json)).
