---
title: Il soft fork della DAO viene proposto e abbandonato
summary: Il 2016-06-24 Geth 1.4.8 e Parity 1.2.0 hanno permesso ai miner di votare un soft fork che congelava i fondi della DAO, e dopo che il 2016-06-28 è emersa una falla di tipo denial of service il voto è fallito al blocco 1.800.000.
aliases: [Soft fork delle DAO Wars]
caption: I miner votano sul congelamento dei fondi della DAO, poi lo abbandonano per una falla DoS.
translation: machine
---

Il 2016-06-24 Péter Szilágyi ha annunciato Geth 1.4.8, nome in codice “DAO Wars”, e ha detto che Parity 1.2.0 includeva un meccanismo simile. I miner che avviavano Geth con `--dao-soft-fork` abbassavano i limiti di gas dei blocchi “verso Pi milioni”, gli altri li mantenevano a 4,7 milioni. Se il blocco decisivo 1800000 avesse avuto un limite di gas pari o inferiore a 4M, i client aggiornati avrebbero bloccato le transazioni della DAO che rilasciavano fondi, per tutte le DAO, lasciando ad alcuni account in whitelist il compito di restituirli ([Ethereum Foundation](https://blog.ethereum.org/2016/06/24/dao-wars-youre-voice-soft-fork-dilemma)). Coinfox ha citato un utente di Reddit secondo cui “Non sembra possibile che questa cosa sia stata testata a dovere” ([Coinfox](https://www.coinfox.info/news/5791-ethereum-launches-voting-on-the-dao-soft-fork-fix)).

Il 2016-06-28 Tjaden Hess, River Keefer ed Emin Gün Sirer hanno mostrato un vettore di denial of service. Con il fork, le transazioni che toccavano una DAO “falliranno l'esecuzione ma non sarà addebitato alcun gas” ([Hacking, Distributed](https://hackingdistributed.com/2016/06/28/ethereum-soft-fork-dos-vector/)). Lo stesso giorno un avviso di sicurezza di Felix Lange ha invitato i miner a usare geth 1.4.7, oppure la 1.4.8 senza l'opzione ([Ethereum Foundation](https://blog.ethereum.org/2016/06/28/security-alert-dos-vulnerability-in-the-soft-fork)). Il blocco 1.800.000, minato il 2016-06-30 alle 16:38 UTC, ha un limite di gas di 4.712.388, quindi il fork non si è attivato ([Blockscout](https://etc.blockscout.com/block/1800000)).

La cronologia di ethereumclassic.org dice che i miner “decidono in fretta di NON usarlo”, lasciando “un hard fork controverso” come unica opzione rimasta ([ethereumclassic.org](https://ethereumclassic.org/knowledge/history/)). È diventato il [[dao-fork]].
