---
summary: Client σε Go για το Ethereum Classic και το testnet Mordor, παράγωγο του go-ethereum που ενσωματώνει τις εκδόσεις του, με συντηρητή τον Diego LL.
translation: machine
---

Το Core-Geth είναι παράγωγο του [go-ethereum](https://github.com/ethereum/go-ethereum) που κρατά το RPC, το CLI και τη δομή αποθήκευσης της αρχικής βάσης κώδικα, ενώ προσθέτει ρυθμίσεις για το Ethereum Classic, το testnet Mordor και άλλες αλυσίδες απόδειξης εργασίας. Η Ethereum Classic Core το ανακοίνωσε στις 2020-03-05 ως διανομή του go-ethereum. Στις 2020-05-21 η ETC Labs Core δημοσίευσε οδηγό για διαχειριστές κόμβων που μεταφέρονταν από το Parity στο Core-Geth.

Το [[etc-cooperative]] ανακοίνωσε στις 2021-12-22 ότι χρηματοδοτεί την ανάπτυξη του Core-Geth. Ο [[diego-ll]] συντηρεί σήμερα τον client. Οι εκδόσεις κυκλοφορούν από το αποθετήριο `etclabscore/core-geth` με άδεια LGPL-3.0, με builds για Linux, macOS, Windows και αρκετές πλατφόρμες ARM. Η τελευταία έκδοση τη στιγμή που γράφεται το κείμενο είναι η v1.12.23, που δημοσιεύτηκε στις 2026-08-14 και μεταφέρει από το go-ethereum την καθυστερημένη αποκωδικοποίηση μηνυμάτων p2p.

Ο client συγχρονίζεται σε λειτουργία snap ή full και κρατά πλήρες ιστορικό με το `--gcmode archive`. Το κείμενο του [[ecip-1100]] χρησιμοποιεί το `etclabscore/core-geth` ως υλοποίηση αναφοράς του MESS.

Η δουλειά για το Wasp ([ECIP-1132](https://ecips.ethereumclassic.org/ECIPs/ecip-1132)) βρίσκεται στο branch `forks/wasp` και, στις 2026-12-28, δεν περιλαμβάνεται σε καμία έκδοση. Οι περισσότεροι κόμβοι του δικτύου τρέχουν Core-Geth, και η [σελίδα PQAI](/pqai/) έχει τις εντολές για τους άλλους τέσσερις.
