---
title: De DAO soft fork wordt voorgesteld en afgeblazen
summary: Op 2016-06-24 lieten Geth 1.4.8 en Parity 1.2.0 miners stemmen over een soft fork die het geld van The DAO zou bevriezen, en nadat op 2016-06-28 een denial-of-service-lek aan het licht kwam, haalde de stemming het niet bij blok 1,800,000.
aliases: [DAO Wars Soft Fork]
caption: Miners stemmen over het bevriezen van DAO-geld en laten het dan vallen om een DoS-lek.
translation: machine
---

Op 2016-06-24 kondigde Péter Szilágyi Geth 1.4.8 aan, met de codenaam "DAO Wars", en zei dat Parity 1.2.0 een vergelijkbaar mechanisme had. Miners die Geth met `--dao-soft-fork` startten, verlaagden de gaslimiet van blokken "richting Pi miljoen", en de overigen hielden die op 4,7 miljoen. Als het beslissende blok 1800000 een gaslimiet van 4M of minder had, zouden bijgewerkte clients DAO-transacties die geld vrijgeven blokkeren, voor alle DAO's, waarbij een paar accounts op een whitelist overbleven om het geld terug te geven ([Ethereum Foundation](https://blog.ethereum.org/2016/06/24/dao-wars-youre-voice-soft-fork-dilemma)). Coinfox citeerde een Reddit-gebruiker die zei "Het lijkt niet mogelijk dat dit ding goed is getest" ([Coinfox](https://www.coinfox.info/news/5791-ethereum-launches-voting-on-the-dao-soft-fork-fix)).

Op 2016-06-28 toonden Tjaden Hess, River Keefer en Emin Gün Sirer een denial-of-service-vector aan. Onder de fork zouden transacties die een DAO raken "bij de uitvoering mislukken, maar er wordt geen gas in rekening gebracht" ([Hacking, Distributed](https://hackingdistributed.com/2016/06/28/ethereum-soft-fork-dos-vector/)). Dezelfde dag raadde een beveiligingswaarschuwing van Felix Lange miners aan om geth 1.4.7 te draaien, of 1.4.8 zonder de vlag ([Ethereum Foundation](https://blog.ethereum.org/2016/06/28/security-alert-dos-vulnerability-in-the-soft-fork)). Blok 1,800,000, gemined op 2016-06-30 om 16:38 UTC, heeft een gaslimiet van 4,712,388, dus de fork werd niet actief ([Blockscout](https://etc.blockscout.com/block/1800000)).

Volgens de tijdlijn van ethereumclassic.org besloten miners "al snel hem NIET te gebruiken", waardoor "een controversiële hard fork" als enige optie overbleef ([ethereumclassic.org](https://ethereumclassic.org/knowledge/history/)). Dat werd de [[dao-fork]].
