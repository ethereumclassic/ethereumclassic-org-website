---
title: Shanghai-DoS-aanvallen bereiken ETC
summary: Vanaf 2016-09-22 vertraagden spamtransacties met te goedkope opcodes zoals EXTCODESIZE eerst Ethereum en daarna ETC, totdat ETC de prijzen ervan aanpaste in zijn eerste hard fork op 2016-10-25.
caption: Spam op goedkope opcodes legt nodes op beide ketens lam.
translation: machine
---

Op 2016-09-22 zei [[jeffrey-wilcke]] van de Ethereum Foundation tegen miners "Het netwerk wordt aangevallen." De aanvalstransacties riepen de opcode EXTCODESIZE ongeveer 50.000 keer per blok aan. Die kostte weinig gas maar dwong nodes om de state van schijf te lezen, waardoor het verwerken van sommige blokken lang duurde ([Ethereum Foundation](https://blog.ethereum.org/2016/09/22/ethereum-network-currently-undergoing-dos-attack)). [[christian-seberino]] schreef dat de aanvallen rond de ontwikkelaarsconferentie in Shanghai begonnen en weken aanhielden, met te goedkoop geprijsde instructies zoals EXTCODESIZE, EXTCODECOPY, BALANCE, SLOAD, CALL en SUICIDE, en dat ETC uiteindelijk op dezelfde manier werd aangevallen ([ethereumclassic.org](https://ethereumclassic.org/blog/2016-10-13-denial-of-service)).

[[arvicco]] schreef op 2016-10-17 dat beide netwerken in de voorgaande week "nauwelijks bruikbaar" waren gemaakt. Synchroniseren vertraagde en stokte, geldige transacties wachtten lang op een blok, en full nodes van Parity en Geth crashten. Fixes in de clients konden "maar zoveel doen", dus had ETC een hard fork nodig om de prijzen van de operaties aan te passen, terwijl Ethereum voor de zijne, [[tangerine-whistle]], blok 2,463,000 koos ([ethereumclassic.org](https://ethereumclassic.org/blog/2016-10-17-gas-reprice-hard-fork)).

De fork van ETC, [[gas-reprice]], ging live bij blok 2,500,000, gemined op 2016-10-25 04:06 UTC ([Blockscout](https://etc.blockscout.com/block/2500000)). Het projectblog meldde geen netsplit ([ethereumclassic.org](https://ethereumclassic.org/blog/2016-10-17-gas-reprice-hard-fork)).
