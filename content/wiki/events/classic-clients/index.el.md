---
title: Το Geth και το Parity βγάζουν εκδόσεις για το ETC
summary: Στις 2016-07-27 το fork ethereumproject του go-ethereum κυκλοφόρησε το Ethereum Classic 1.4.10 με αφαιρεμένο τον κώδικα του DAO, και στις 2016-07-31 το Parity 1.2.3 διόρθωσε προβλήματα σταθερότητας του δικτύου και στις δύο αλυσίδες.
caption: Κυκλοφορεί το Geth 1.4.10 για το ETC και ακολουθεί το Parity 1.2.3.
translation: machine
---

Στις 19:41 UTC στις 2016-07-27 το fork ethereumproject του go-ethereum δημοσίευσε το Ethereum Classic 1.4.10, με tag `6aaf5f3`, ένα «build του Geth 1.4.10 αποκλειστικά για το δίκτυο Ethereum Classic». Είχε «αφαιρεμένο όλο τον κώδικα του DAO» και δεν χρειαζόταν επιπλέον flags. Έμενε εκτός της αλυσίδας του fork προσθέτοντας το πρώτο αποκλίνον hash στον χάρτη BadHash, ενώ τους bootnodes του έτρεχαν τέσσερις εθελοντές. Θα ακολουθούσε ένα πορτοφόλι Classic Mist ([GitHub](https://github.com/ethereumproject/go-ethereum/releases/tag/6aaf5f3)).

Η Ethcore ([[parity-technologies]]) είχε κυκλοφορήσει το [[dao-fork]] ενεργοποιημένο από προεπιλογή στο Parity 1.2.2 στις 2016-07-16 ([Parity changelog](https://github.com/openethereum/openethereum/blob/v2.0.0/docs/CHANGELOG-1.2.md)). Το CoinDesk ανέφερε στις 2016-07-24 ότι ο Gavin Wood είχε πει στο Twitter ότι η Ethcore δούλευε πάνω σε μια έκδοση του Parity που θα υποστήριζε το Ethereum Classic ([CoinDesk](http://www.coindesk.com/ethereum-hard-fork-creates-competing-currencies-support-ethereum-classic-rises/)). Το Parity 1.2.3 ακολούθησε στις 2016-07-31 ως έκδοση διορθώσεων που «αντιμετωπίζει προβλήματα σταθερότητας δικτύου τόσο στην αλυσίδα Ethereum HF όσο και στην Ethereum classic» και άλλαξε το API ιχνηλάτησης ([Parity changelog](https://github.com/openethereum/openethereum/blob/v2.0.0/docs/CHANGELOG-1.2.md), [GitHub](https://github.com/openethereum/openethereum/releases/tag/v1.2.3)).
