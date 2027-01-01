---
title: The DAO viene svuotata
summary: Un bug di reentrancy permette a un attaccante di spostare circa 3,6 milioni di ETH da The DAO a una DAO figlia.
aliases: [L'hack di The DAO]
caption: Un bug di reentrancy sposta circa 3,6 milioni di ETH (ed ETC) fuori da The DAO.
translation: machine
---

Il 2016-06-17, a partire dal blocco 1718497, un attaccante ha chiamato la funzione di split di The DAO in modo ricorsivo dall'interno della funzione stessa, raccogliendo ether molte volte in ogni transazione. Circa 3,6 milioni di ETH, più o meno un terzo dell'ether contenuto in The DAO, sono finiti in una DAO figlia all'indirizzo `0x304a554a310c7e546dfe434669c62820b7d83490` ([Wikipedia](https://en.wikipedia.org/wiki/The_DAO)).

Le regole della DAO figlia bloccavano i fondi per circa 27 giorni. Il post della Ethereum Foundation dello stesso giorno proponeva un soft fork per bloccare i prelievi, "with NO ROLLBACK" ([Ethereum Foundation](https://blog.ethereum.org/2016/06/17/critical-update-re-dao-vulnerability)). Una vulnerabilità denial-of-service ha affondato il soft fork, e la Foundation ha distribuito invece un hard fork, il [[dao-fork]] al blocco 1,920,000 il 2016-07-20. La catena che non lo ha adottato è andata avanti come Ethereum Classic.
