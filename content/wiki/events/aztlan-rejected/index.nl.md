---
title: De Aztlán-upgrade wordt geschrapt
summary: Op 2020-02-26 besloot een core developer call Aztlán, de bijbehorende Phoenix-fix en een testnet-patch te verwerpen, nadat problemen met EIP-2200 beide testnets kapot hadden achtergelaten, en Phoenix vanaf nul te schrijven.
caption: Bugs rond EIP-2200 doen Aztlán de das om en Phoenix begint opnieuw.
translation: machine
---

Aztlán ([[ecip-1061]]) bracht EIP-2200 naar ETC zonder EIP-1884 en ging live op de testnets [[mordor|Mordor]] en [[kotti|Kotti]]. Daarna stapelden de fixes zich op. Op 2020-02-20 zette [[meowsbits]] de gang van zaken uiteen. [[ecip-1078]] verving EIP-2200 door EIP-1283 en EIP-1706, Greg meende dat EIP-2200 verkeerd was geïmplementeerd in go-ethereum, Multi-Geth en Parity, de clients werden gepatcht en de fix "zou Kotti en Mordor breken", waarop [[ecip-1086]] een uitzondering voor de testnets voorstelde ([meowsbits](https://gist.github.com/meowsbits/ddf54e7cb225e7f89b3ed0b7d92b8a37)).

> Dus nu weet eigenlijk niemand zeker wat EIP2200 nu precies had moeten doen

Op 2020-02-21 opende [[talha-cross]] een pull request om alle drie te verwerpen "wegens zorgen over veiligheid en stabiliteit en om verder te gaan met het vanaf nul schrijven van een phoenix-voorstel" ([GitHub](https://github.com/ethereumclassic/ECIPs/pull/297)). De call kwam op 2020-02-26 om 13:00 UTC bijeen op Discord ([ethereumclassic.org](https://ethereumclassic.org/blog/2020-02-26-core-devs-call-phoenix-upgrade-from-scratch/)). De notulen vermelden "algemene overeenstemming over het verwerpen van aztlan (1061), phoenix fix (1078) en testnet fix (1086)", ruwe consensus over het naar last call brengen van [[ecip-1088]], en testnets die "terugkeren naar de agharta-keten" ([GitHub](https://github.com/ethereumclassic/ECIPs/issues/298)). [[yaz-khoury]] mergede de verwerping om 15:16 UTC ([GitHub](https://github.com/ethereumclassic/ECIPs/pull/297)). De nieuwe [[phoenix]]-fork werd later vastgelegd op mainnetblok 10,500,839 ([GitHub](https://github.com/ethereumclassic/ECIPs/issues/298)).
