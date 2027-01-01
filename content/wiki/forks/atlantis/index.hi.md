---
summary: 2019-09-12 को ब्लॉक 8,772,000 पर हुआ ETC अपग्रेड, जिसने Spurious Dragon और Byzantium के बदलाव जोड़े, जिनमें REVERT, STATICCALL और रसीद स्टेटस कोड शामिल हैं।
caption: "Byzantium के EVM बदलाव लाता है।"
translation: machine
---

Atlantis, Ethereum के Spurious Dragon और Byzantium के बाक़ी बदलाव Ethereum Classic में लाया। यह 2019-09-12 को ब्लॉक 8,772,000 पर सक्रिय हुआ, जैसा meowsbits के [[ecip-1054]] में निर्दिष्ट था।

इसने दस EIP सक्षम किए। Spurious Dragon से state-trie की सफ़ाई (EIP-161) और कॉन्ट्रैक्ट कोड आकार की सीमा (EIP-170) आई। Byzantium से `REVERT`, `RETURNDATASIZE`, `RETURNDATACOPY` और `STATICCALL` ऑपकोड, `alt_bn128` और modular exponentiation प्रीकंपाइल, रसीदों में ट्रांज़ैक्शन स्टेटस कोड (EIP-658) और अंकल ब्लॉक गिनने वाला कठिनाई समायोजन (EIP-100) आए।

Constantinople के फ़ीचर जान-बूझकर बाहर रखे गए ताकि इन बदलावों को अलग से जाँचा जा सके। वे [[agharta]] में आए। मेननेट से पहले Atlantis जून और जुलाई 2019 में [[kensington|Kensington]] पर ब्लॉक 100, [[kotti]] पर 716,617 और [[morden|Morden Classic]] पर 4,729,274 पर चला।

घोषणा: [Atlantis Hard Fork Upgrade](/blog/2019-09-12-atlantis-hard-fork-upgrade/)।
