---
title: The DAO wird leergeräumt
summary: Ein Reentrancy-Fehler erlaubt es einem Angreifer, rund 3,6 Millionen ETH aus The DAO in eine Child DAO zu verschieben.
aliases: [Der DAO-Hack]
caption: Ein Reentrancy-Fehler zieht rund 3,6 Millionen ETH (und ETC) aus The DAO ab.
location: Online
translation: machine
---

Am 2016-06-17 rief ein Angreifer ab Block 1718497 die Split-Funktion von The DAO rekursiv aus sich selbst heraus auf und sammelte in jeder Transaktion vielfach Ether ein. Rund 3,6 Millionen ETH, etwa ein Drittel des Ethers in The DAO, wanderten in eine Child DAO unter `0x304a554a310c7e546dfe434669c62820b7d83490` ([Wikipedia](https://en.wikipedia.org/wiki/The_DAO)).

Die Regeln der Child DAO sperrten die Gelder für etwa 27 Tage. Der noch am selben Tag veröffentlichte Beitrag der Ethereum Foundation schlug eine Soft Fork vor, um Auszahlungen zu blockieren, „OHNE ROLLBACK“ ([Ethereum Foundation](https://blog.ethereum.org/2016/06/17/critical-update-re-dao-vulnerability)). Eine Denial-of-Service-Schwachstelle brachte die Soft Fork zu Fall, und die Foundation lieferte stattdessen eine Hard Fork aus, den [[dao-fork]] bei Block 1,920,000 am 2016-07-20. Die Chain, die ihn nicht übernahm, lief als Ethereum Classic weiter.
