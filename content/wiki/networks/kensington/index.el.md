---
title: Testnet Kensington
summary: Ένα βραχύβιο testnet απόδειξης εργασίας Ethash από τον Ιούνιο του 2019, που στήθηκε για να δοκιμαστεί η αναβάθμιση Atlantis σε όλους τους clients και αντικαταστάθηκε από το Mordor τον Οκτώβριο εκείνου του έτους.
translation: machine
---

Το Kensington ήταν ένα προσωρινό testnet απόδειξης εργασίας για τη δοκιμή του [[atlantis]] πριν από το mainnet. Τα αρχεία διαμόρφωσής του ανέβηκαν στο αποθετήριο [eth-classic/kensington](https://github.com/eth-classic/kensington) στις 2019-06-04, με το Atlantis ορισμένο στο μπλοκ 100 ([ECIP-1054](https://ecips.ethereumclassic.org/ECIPs/ecip-1054)).

Η [ανάρτηση για την εκκίνηση του Mordor](https://ethereumclassic.org/blog/2019-10-04-mordor-testnet-launch) το καταγράφει ως εξής.

> Genesis 2019, απόδειξη εργασίας Ethash, Görli Testnet Initiative & ChainSafe, ad-hoc δοκιμές του `Atlantis`, Morden - αρχικό nonce = Kensington, υποστήριξη από όλους τους clients

Τα αρχεία genesis δίνουν chain ID 1337 και network ID 88 ([Multi-Geth genesis](https://github.com/eth-classic/kensington/blob/master/mgeth.json)). Το chain ID 1337 είναι επίσης η προεπιλογή αρκετών τοπικών αλυσίδων ανάπτυξης, οπότε ένα πορτοφόλι που έχει ακόμη αποθηκευμένο το Kensington θα μπερδέψει τα δύο. Σε αυτό μπορούσαν να συνδεθούν τα Parity Ethereum 2.4.7, Geth Classic 6.0.6 και Multi-Geth 1.9.1 ή νεότερο.

Τον Οκτώβριο του 2019 το αποθετήριο ενημερώθηκε για να αναφέρει ότι το [[mordor]] το είχε αντικαταστήσει.
