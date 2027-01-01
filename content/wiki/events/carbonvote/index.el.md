---
title: Το Carbonvote ορίζει την προεπιλογή για το hard fork
summary: Μια ψηφοφορία νομισμάτων Carbonvote που καταμετρήθηκε στο μπλοκ 1.894.000 στις 2016-07-16 έδωσε περίπου 3,96 εκατομμύρια ETH υπέρ του hard fork του DAO και 0,58 εκατομμύρια κατά, και το Geth έκανε το fork προεπιλογή του.
aliases: [Carbonvote]
caption: Μια ψηφοφορία νομισμάτων ενεργοποιεί από προεπιλογή το fork του DAO.
translation: machine
---

Στις 2016-07-15 ο [[jeffrey-wilcke]] έγραψε στο ιστολόγιο του [[ethereum-foundation]] ότι «το εργαλείο της κοινότητας carbonvote θα χρησιμοποιηθεί για να οριστεί η προεπιλεγμένη επιλογή fork στο Geth», με τις ψήφους να καταμετρώνται στο μπλοκ 1894000 ([Ethereum Foundation](https://blog.ethereum.org/2016/07/15/to-fork-or-not-to-fork/)). Το fork θα ακολουθούσε την προδιαγραφή του Christoph Jentzsch της 2016-07-14, η οποία μεταφέρει το ether του The DAO και των θυγατρικών DAO του σε ένα συμβόλαιο ανάληψης στο μπλοκ 1920000 ([Slock.it](https://blog.slock.it/hard-fork-specification-24b889e70703)). Οι κάτοχοι ψήφιζαν στέλνοντας μια συναλλαγή 0 ETH σε μια διεύθυνση YES ή NO, και μετρούσε όλο το ether της διεύθυνσης αποστολής ([Carbonvote](http://www.carbonvote.com/)).

Το μπλοκ 1894000 εξορύχθηκε στις 06:20 UTC στις 2016-07-16 ([Blockscout](https://etc.blockscout.com/block/1894000)). Το Carbonvote έδειχνε 3.964.371 ETH υπέρ του YES και 577.899 ETH υπέρ του NO ([Carbonvote](http://www.carbonvote.com/)). Η Wikipedia υπολογίζει τη συμμετοχή σε 5,5% της προσφοράς των 82.054.716 ETH, με 87% υπέρ και το ένα τέταρτο των ψήφων υπέρ να προέρχεται από μία μόνο διεύθυνση ([Wikipedia](https://en.wikipedia.org/wiki/Ethereum_Classic)). Το Geth 1.4.10, που κυκλοφόρησε στις 16:31 UTC την ίδια ημέρα, θα «υποστήριζε από προεπιλογή το fork σύμφωνα με την ψήφο της πλειοψηφίας» όταν δεν είχε οριστεί κάποια επιλογή ([GitHub](https://github.com/ethereum/go-ethereum/releases/tag/v1.4.10)). Ακολούθησε το Parity 1.2.2 στις 17:03 UTC με το hard fork «ενεργοποιημένο από προεπιλογή» ([GitHub](https://github.com/openethereum/parity-ethereum/releases/tag/v1.2.2)).

Η ιδρυτική ανάρτηση του έργου ETC τη χαρακτήρισε «επιμελώς κρυμμένη ψηφοφορία υπέρ του fork» και διάβασε το αποτέλεσμα ως 19% των κατόχων να διαφωνούν ([ethereumclassic.org](https://ethereumclassic.org/blog/2016-07-15-start-ethereum-classic-project/)). Το fork εκτελέστηκε τέσσερις ημέρες αργότερα ως το [[dao-fork]].
