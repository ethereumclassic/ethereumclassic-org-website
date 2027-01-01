---
title: Testnet Morden Classic
aliases: [Morden, Morden Classic]
summary: Το αρχικό testnet απόδειξης εργασίας του Ethereum από το 2015, που συνέχισε να λειτουργεί στην πλευρά του Classic ως Morden Classic και έχασε την υποστήριξη της κοινότητας με την αναβάθμιση Phoenix του 2020.
translation: machine
---

Το Morden ήταν το testnet απόδειξης εργασίας που ξεκίνησε μαζί με το Ethereum το 2015 και εξορυσσόταν με Ethash. Η [ανάρτηση για την εκκίνηση του Mordor](https://ethereumclassic.org/blog/2019-10-04-mordor-testnet-launch) καταγράφει την ιστορία του με λίγα λόγια.

> Genesis 2015 με το Ethereum, απόδειξη εργασίας Ethash, προβλήματα το 2016 με το αρχικό nonce `2**20`, το 2017 το Ethereum Foundation το εγκατέλειψε, 2017 Morden Classic

Αφού το άφησε το Ethereum Foundation, οι clients του Ethereum Classic το κράτησαν σε λειτουργία ως Morden Classic, με chain ID 62, network ID 2 και ένα νόμισμα που ονομαζόταν Morden Ether (TETC) ([ethereum-lists](https://github.com/ethereum-lists/chains/blob/master/_data/chains/eip155-62.json)). Το Geth Classic το εκτελούσε με `geth --testnet` και το Parity Ethereum με `parity --chain morden`. Το Multi-Geth δεν το υποστήριξε ποτέ ([eth-classic/morden](https://github.com/eth-classic/morden)).

Οι αναβαθμίσεις του ETC έτρεχαν στο Morden πριν από το mainnet. Το [[atlantis]] ενεργοποιήθηκε στο μπλοκ 4.729.274 τον Ιούλιο του 2019 ([ECIP-1054](https://ecips.ethereumclassic.org/ECIPs/ecip-1054)) και το [[agharta]] στο μπλοκ 5.000.381 στις 2019-11-13 ([ECIP-1056](https://ecips.ethereumclassic.org/ECIPs/ecip-1056)).

Η εκκίνηση του [[mordor]] στις 2019-10-04 προοριζόταν να το αντικαταστήσει. Στη συνέχεια το [[ecip-1088]], η αναβάθμιση [[phoenix]], τερμάτισε την υποστήριξη.

> Τόσο ο client Geth Classic όσο και το testnet Morden δεν θα υποστηρίζονται πλέον από την κοινότητα και δεν θα λάβουν τις αναβαθμίσεις _Phoenix_.

Τον Οκτώβριο του 2021 δημοσιεύτηκαν δύο bootnodes για όποιον θέλει να αρχειοθετήσει την αλυσίδα. Το README κατονομάζει τα OpenEthereum v3.2.6, Parity Ethereum v2.7.2 και Classic Geth v6.1.12 ως clients που γνωρίζουν ακόμη την τελευταία του διαμόρφωση, και σημειώνει ότι το μη μηδενικό αρχικό nonce εμποδίζει τα Geth, Multi-Geth και Core-Geth να το συγχρονίσουν ([eth-classic/morden](https://github.com/eth-classic/morden)).
