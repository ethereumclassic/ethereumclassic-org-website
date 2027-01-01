---
summary: 2020-01-12 को ब्लॉक 9,573,000 पर हुआ ETC अपग्रेड, जिसने Constantinople के CREATE2, EXTCODEHASH और bitwise shift ऑपकोड जोड़े, पर EIP-1283 वाला SSTORE बदलाव नहीं।
caption: "Constantinople के बदलाव, CREATE2 सहित।"
translation: machine
---

Agharta, Ethereum के Constantinople अपग्रेड के EVM ऑपकोड Ethereum Classic में लाया। यह 2020-01-12 को ब्लॉक 9,573,000 पर सक्रिय हुआ, जैसा meowsbits और Wei Tang के [[ecip-1056]] में निर्दिष्ट था।

इसने तीन EIP सक्षम किए। EIP-145 bitwise shift निर्देश जोड़ता है, EIP-1014 `CREATE2` ऑपकोड जोड़ता है और EIP-1052 `EXTCODEHASH` जोड़ता है। इसमें Ethereum का Petersburg बदलाव भी शामिल था, जिसने रीएंट्रेंसी की समस्या मिलने के बाद EIP-1283 वाली `SSTORE` net gas metering हटा दी।

टेस्टनेट पहले बदले गए। [[morden|Morden Classic]] 2019-11-13 को ब्लॉक 5,000,381 पर, Mordor 2019-11-20 को 301,243 पर और Kotti 2019-12-11 को 1,705,549 पर बदले।

घोषणा: [Agharta Hard Fork Upgrade](/blog/2020-01-11-agharta-hard-fork-upgrade/)।
