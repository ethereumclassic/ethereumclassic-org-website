---
title: The DAO wordt leeggehaald
summary: Door een reentrancy-bug kan een aanvaller ongeveer 3,6 miljoen ETH uit The DAO naar een child-DAO verplaatsen.
aliases: [De DAO-hack]
caption: Een reentrancy-bug verplaatst ongeveer 3,6 miljoen ETH (en ETC) uit The DAO.
translation: machine
---

Op 2016-06-17, vanaf blok 1718497, riep een aanvaller de splitsfunctie van The DAO recursief vanuit zichzelf aan en haalde in elke transactie vele malen ether op. Ongeveer 3,6 miljoen ETH, ruwweg een derde van de ether in The DAO, ging naar een child-DAO op `0x304a554a310c7e546dfe434669c62820b7d83490` ([Wikipedia](https://en.wikipedia.org/wiki/The_DAO)).

De regels van de child-DAO zetten het geld ongeveer 27 dagen vast. Het bericht van de Ethereum Foundation op dezelfde dag stelde een soft fork voor om opnames te blokkeren, "with NO ROLLBACK" ([Ethereum Foundation](https://blog.ethereum.org/2016/06/17/critical-update-re-dao-vulnerability)). Een denial-of-service-lek bracht de soft fork ten val, en de Foundation bracht in plaats daarvan een hard fork uit, de [[dao-fork]] bij blok 1,920,000 op 2016-07-20. De keten die die fork niet overnam, ging verder als Ethereum Classic.
