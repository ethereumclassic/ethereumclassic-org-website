---
title: Hyperledger Besu dodaje ETC
summary: Od 2019-11-08 do 2019-11-15 Hyperledger Besu spojio je četiri ChainSafeova pull requesta za Ethereum Classic, objavljena u verziji Besu 1.3.5 dana 2019-11-20.
caption: Java klijent preuzima ChainSafeovu podršku za ETC.
translation: machine
---

[[bob-summerwill]] je 2019-09-10 objavio da [[etc-cooperative]] „financira ChainSafe da implementira podršku za Ethereum Classic u kodnoj bazi Hyperledger Besu” ([Bob Summerwill](https://medium.com/@bobsummerwill/etc-support-in-hyperledger-besu-d70551830a24)). Kod je napisao Edward Mack na granama [[chainsafe|ChainSafea]]. PR 176, spojen 2019-11-08, dodao je „čitanje konfiguracije za mrežu classic i testnu mrežu kotti” te provjeru peerova po bloku DAO forka ([PR 176](https://github.com/besu-eth/besu/pull/176)). Uslijedili su ETC-ovi forkovi. [[die-hard|DieHard]] (ECIP-1010 i ECIP-1015) spojen je 2019-11-12 ([PR 177](https://github.com/besu-eth/besu/pull/177)), [[gotham|Gotham]] s monetarnom politikom ECIP-1017 2019-11-13 ([PR 178](https://github.com/besu-eth/besu/pull/178)), a [[atlantis|Atlantis]] 2019-11-15 ([PR 179](https://github.com/besu-eth/besu/pull/179)).

Besu 1.3.5, objavljen 2019-11-20, naveo je sva četiri uz „zahvale korisniku edwardmack” ([izdanje](https://github.com/besu-eth/besu/releases/tag/1.3.5)). [[donald-mcintyre]] kasnije je napisao da je „ETC Cooperative financirao integraciju podrške za ETC u glavni softver Hyperledger Besu, pa to nije nizvodna inačica glavnog softvera kao što je Core Geth” ([ethereumclassic.org](https://ethereumclassic.org/blog/2023-01-10-hyperledger-besu-explained)).
