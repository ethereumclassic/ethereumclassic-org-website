---
summary: 2024 का ETC अपग्रेड, जो ब्लॉक 19,250,000 पर Shanghai के EVM बदलाव लाया, जिनमें PUSH0 शामिल है। उसी ब्लॉक पर MESS बंद हो गया।
caption: "Shanghai के बदलाव। MESS बंद हो जाता है।"
translation: machine
---

Spiral, Ethereum के Shanghai अपग्रेड के फ़ीचर Ethereum Classic में लाया, ताकि Ethereum के साथ संगतता बनी रहे।

घोषणा: [Spiral Upgrade Retrospective: Success](/blog/2024-02-23-spiral-upgrade-retrospective-success/)।

Spiral, Mordor पर ब्लॉक 9,957,000 से जाँच के बाद, ब्लॉक 19,250,000 पर सक्रिय हुआ, जो 2024-02-05 01:37 UTC पर माइन हुआ। [[ecip-1109]] में EIP-3651 (warm COINBASE), EIP-3855 (PUSH0), EIP-3860 (initcode सीमा और मीटरिंग) और EIP-6049 (SELFDESTRUCT को अप्रचलित घोषित करने की सूचना) शामिल हैं। यह EIP-4399 को छोड़ता है, इसलिए ETC पर ऑपकोड 0x44 अब भी ब्लॉक कठिनाई लौटाता है, और EIP-4895 को, क्योंकि ETC में कोई वैलिडेटर नहीं है। [[ecip-1110]] ने MESS बंद करने के लिए वही ब्लॉक तय किया, देखें [[mess-off]]।
