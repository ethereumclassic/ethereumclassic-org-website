---
title: Testnet Mordor
summary: Το κύριο testnet του Ethereum Classic, μια αλυσίδα απόδειξης εργασίας Etchash με chain ID 63, που ξεκίνησε τον Οκτώβριο του 2019 για να αντικαταστήσει τα Morden, Kensington και Nazgul.
translation: machine
---

Το Mordor ανακοινώθηκε στις 2019-10-04 ως ένα testnet απόδειξης εργασίας Ethash με δίκαιη εκκίνηση, υποστηριζόμενο από όλους τους clients του ETC, με σκοπό να αντικαταστήσει τα testnets [[morden|Morden]], [[kensington|Kensington]] και [[nazgul|Nazgul]] ([ανάρτηση εκκίνησης](https://ethereumclassic.org/blog/2019-10-04-mordor-testnet-launch)). Το μπλοκ genesis του φέρει ημερομηνία 2019-10-03 22:31 UTC ([μπλοκ 0](https://etc-mordor.blockscout.com/block/0)). Όπως το mainnet, πλέον εξορύσσεται με Etchash, και οι αναβαθμίσεις του ETC ενεργοποιούνται στο Mordor πριν φτάσουν στο mainnet ([[mainnet]]).

Το νόμισμα είναι το Mordor Ether (METC), που διανέμεται από εθελοντικά faucets ή εξορύσσεται τοπικά με `geth --mordor --mine` στο Core-Geth ([οδηγός testnet](https://ethereumclassic.org/blog/2023-06-13-using-the-etc-testnet-mordor)). Το ETC Cooperative συντηρεί το δημόσιο endpoint `https://rpc.mordor.etccooperative.org`, και τα [[0xrpc]], [[etc-network-info]], [[thirdweb]] και [[blockscout-api-rpc|Blockscout]] προσφέρουν endpoints χωρίς κλειδί. Τα [[tatum]], [[swiftnodes]], [[getblock]] και [[routemesh]] εξυπηρετούν το Mordor με δωρεάν κλειδί ή με αυστηρό όριο αιτημάτων. Το Blockscout διατηρεί έναν [explorer](https://etc-mordor.blockscout.com). Τα faucets που αναγράφονται στο ethereum-lists είναι το [HebeSwap](https://easy.hebeswap.com/#/faucet) και το [faucet.mordortest.net](https://faucet.mordortest.net). Η διαμόρφωση βρίσκεται στο [github.com/mordortestnet](https://github.com/mordortestnet).

Το [[kotti]], ένα δίκτυο proof-of-authority που είναι πλέον εκτός λειτουργίας, λειτουργούσε παράλληλα με το Mordor μέχρι που το Core-Geth το κατάργησε τον Ιούλιο του 2023.
