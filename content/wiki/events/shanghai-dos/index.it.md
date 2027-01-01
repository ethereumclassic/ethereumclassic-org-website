---
title: Gli attacchi DoS di Shanghai raggiungono ETC
summary: Dal 2016-09-22 transazioni spam che sfruttavano opcode sottoprezzati come EXTCODESIZE hanno rallentato Ethereum e poi ETC, finché ETC non ne ha rivisto il prezzo nel suo primo hard fork il 2016-10-25.
caption: Lo spam su opcode a basso costo blocca i nodi di entrambe le catene.
translation: machine
---

Il 2016-09-22 [[jeffrey-wilcke]] della Ethereum Foundation disse ai miner “La rete è sotto attacco”. Le transazioni dell'attacco chiamavano l'opcode EXTCODESIZE circa 50,000 volte per blocco. Costava poco gas ma costringeva i nodi a leggere lo stato dal disco, così alcuni blocchi richiedevano molto tempo per essere elaborati ([Ethereum Foundation](https://blog.ethereum.org/2016/09/22/ethereum-network-currently-undergoing-dos-attack)). [[christian-seberino]] scrisse che gli attacchi iniziarono intorno alla conferenza degli sviluppatori di Shanghai e andarono avanti per settimane, usando istruzioni sottoprezzate come EXTCODESIZE, EXTCODECOPY, BALANCE, SLOAD, CALL e SUICIDE, e che alla fine ETC fu attaccato allo stesso modo ([ethereumclassic.org](https://ethereumclassic.org/blog/2016-10-13-denial-of-service)).

[[arvicco]] scrisse il 2016-10-17 che nella settimana precedente entrambe le reti erano diventate “a malapena utilizzabili”. La sincronizzazione rallentava e si fermava, transazioni valide aspettavano a lungo un blocco e i full node Parity e Geth andavano in crash. Le correzioni ai client potevano “fare solo fino a un certo punto”, quindi ETC aveva bisogno di un hard fork per rivedere il prezzo delle operazioni, mentre Ethereum scelse il blocco 2,463,000 per il proprio, [[tangerine-whistle]] ([ethereumclassic.org](https://ethereumclassic.org/blog/2016-10-17-gas-reprice-hard-fork)).

Il fork di ETC, [[gas-reprice]], si attivò al blocco 2,500,000, minato il 2016-10-25 alle 04:06 UTC ([Blockscout](https://etc.blockscout.com/block/2500000)). Il blog del progetto non segnalò alcuna divisione della rete ([ethereumclassic.org](https://ethereumclassic.org/blog/2016-10-17-gas-reprice-hard-fork)).
