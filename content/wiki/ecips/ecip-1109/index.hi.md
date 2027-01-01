---
title: Spiral EVM और प्रोटोकॉल अपग्रेड
summary: Spiral हार्ड फ़ोर्क का Meta ECIP, जिसने 2024-02-05 को ब्लॉक 19,250,000 पर PUSH0 जैसे Shanghai के EVM बदलाव ETC पर लाए।
translation: machine
---

Christos Ziogas, [[diego-ll]] और [[meowsbits]] ने, जो [[etc-cooperative]] से जुड़े थे, 2023-05-10 को ECIP-1109 बनाया। यह Ethereum के [[shanghai]] अपग्रेड के चार EIP अपनाता है: EIP-3651 (वार्म COINBASE), EIP-3855 (PUSH0 ऑपकोड), EIP-3860 (initcode के लिए आकार सीमा और गैस मीटर) और EIP-6049 (SELFDESTRUCT के लिए अप्रचलन सूचना)।

यह EIP-4399 (PREVRANDAO) और EIP-4895 (बीकन चेन विदड्रॉल) को छोड़ देता है, जो प्रूफ़ ऑफ़ स्टेक पर निर्भर हैं। ETC पर 0x44 ऑपकोड ब्लॉक कठिनाई ही लौटाता रहता है।

Mordor ने नवंबर 2023 में ब्लॉक 9,957,000 पर ये बदलाव सक्रिय किए। मेननेट पर ये 2024-02-05 01:37 UTC को ब्लॉक 19,250,000 पर लागू हुए, और इनका समर्थन [[core-geth]] v1.12.17 रिलीज़ में था। उसी ब्लॉक पर [[ecip-1110]] के तहत MESS बंद कर दिया गया। यह ECIP Final है।
