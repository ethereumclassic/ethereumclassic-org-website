---
title: Carbonvote fissa l'hard fork come scelta predefinita
summary: Un voto in monete su Carbonvote, conteggiato al blocco 1.894.000 il 2016-07-16, ha registrato circa 3,96 milioni di ETH a favore dell'hard fork della DAO e 0,58 milioni contrari, e Geth ha reso il fork la scelta predefinita.
aliases: [Carbonvote]
caption: Un voto in monete attiva di default il fork della DAO.
translation: machine
---

Il 2016-07-15 [[jeffrey-wilcke]] ha scritto sul blog della [[ethereum-foundation]] che “lo strumento della comunità carbonvote sarà usato per stabilire l'opzione predefinita di Geth sul fork”, con i voti conteggiati al blocco 1894000 ([Ethereum Foundation](https://blog.ethereum.org/2016/07/15/to-fork-or-not-to-fork/)). Il fork avrebbe seguito la specifica di Christoph Jentzsch del 2016-07-14, che sposta l'ether di The DAO e delle sue DAO figlie in un contratto di prelievo al blocco 1920000 ([Slock.it](https://blog.slock.it/hard-fork-specification-24b889e70703)). I possessori votavano inviando una transazione da 0 ETH a un indirizzo YES o NO, e contava tutto l'ether presente sull'indirizzo mittente ([Carbonvote](http://www.carbonvote.com/)).

Il blocco 1894000 è stato minato alle 06:20 UTC del 2016-07-16 ([Blockscout](https://etc.blockscout.com/block/1894000)). Carbonvote mostrava 3.964.371 ETH per YES e 577.899 ETH per NO ([Carbonvote](http://www.carbonvote.com/)). Wikipedia indica un'affluenza del 5,5% sull'offerta di 82.054.716 ETH, con l'87% di favorevoli e un quarto dei sì proveniente da un unico indirizzo ([Wikipedia](https://en.wikipedia.org/wiki/Ethereum_Classic)). Geth 1.4.10, pubblicato alle 16:31 UTC di quel giorno, avrebbe “supportato il fork per impostazione predefinita, secondo il voto di maggioranza” quando non era stata impostata alcuna scelta ([GitHub](https://github.com/ethereum/go-ethereum/releases/tag/v1.4.10)). Parity 1.2.2 è seguito alle 17:03 UTC con l'hard fork “abilitato per impostazione predefinita” ([GitHub](https://github.com/openethereum/parity-ethereum/releases/tag/v1.2.2)).

Il post fondativo del progetto ETC lo ha definito un voto “diligentemente nascosto e favorevole al fork” e ha interpretato il risultato come un 19% di possessori contrari ([ethereumclassic.org](https://ethereumclassic.org/blog/2016-07-15-start-ethereum-classic-project/)). Il fork è avvenuto quattro giorni dopo, come [[dao-fork]].
