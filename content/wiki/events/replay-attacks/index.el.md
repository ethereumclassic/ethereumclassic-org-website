---
title: Επιθέσεις επανάληψης πλήττουν ανταλλακτήρια
summary: Από το fork του DAO στις 2016-07-20, συναλλαγές υπογεγραμμένες για τη μία αλυσίδα επαναλαμβάνονταν στην άλλη, και το Yunbi ανέφερε απώλεια 40.000 ETC.
aliases: [Επιθέσεις επανάληψης]
caption: Οι αναλήψεις στη μία αλυσίδα αντιγράφονται στην άλλη.
translation: machine
---

Μετά το [[dao-fork|fork του DAO]] στις 2016-07-20 και οι δύο αλυσίδες έτρεχαν στους ίδιους clients, οπότε μια συναλλαγή που μεταδιδόταν στη μία μπορούσε να συμπεριληφθεί στην άλλη ([Wikipedia](https://en.wikipedia.org/wiki/Ethereum_Classic)). Στις 2016-07-29 το CoinDesk ανέφερε ότι traders χρησιμοποιούσαν το [[coinbase]] για να αποκτήσουν «δωρεάν» ETC με δημοσιευμένα βήματα. Το Yunbi είπε ότι είχε χάσει 40.000 ETC λόγω της ευπάθειας επανάληψης και θα απορροφούσε τη ζημία. Το BTC-e είπε ότι τα αποθέματά του σε ETC άδειασαν καθώς οι χρήστες μετέφεραν κεφάλαια στο [[poloniex]], και δήλωσε ότι «το ethereum classic στις τρέχουσες συνθήκες είναι απάτη». Το Poloniex και το [[kraken]] δημιούργησαν νέες διευθύνσεις ώστε οι χρήστες να μη στέλνουν και στις δύο αλυσίδες ([CoinDesk](https://www.coindesk.com/markets/2016/07/29/rise-of-replay-attacks-intensifies-ethereum-divide)).

Ο Zsolt Felföldi, που εργαζόταν στον client σε Go του Ethereum, είπε στο CoinDesk ότι «ο διαχωρισμός αυτών των δύο δικτύων δεν είχε ποτέ πραγματικά προγραμματιστεί». Ο [[arvicco]] είπε ότι όσοι έκαναν το fork «έχουν την ευθύνη να καθιερώσουν έναν καθαρό διαχωρισμό» και δεν πρέπει να «μεταθέτουν το βάρος σε όσους παραμένουν στη συναίνεση» ([CoinDesk](https://www.coindesk.com/markets/2016/07/29/rise-of-replay-attacks-intensifies-ethereum-divide)). Ο CEO του [[bittrex]] Bill Shihara είπε ότι «ορισμένα ανταλλακτήρια έχασαν τα tokens των χρηστών τους λόγω της επίθεσης επανάληψης» ([CoinIdol](https://coinidol.com/ethereum-classic-war-at-the-cryptocurrency-exchanges/)). Σε ένα AMA στο Reddit που ανέφερε το Bitcoinist στις 2016-08-11, ο Rob-coinbase της ομάδας ασφαλείας του Coinbase έγραψε ότι «περίπου $40k USD σε ETC δέχτηκαν επίθεση επανάληψης εις βάρος μας», τα οποία έκτοτε ανακτήθηκαν πλήρως για τους πελάτες ([Bitcoinist](https://bitcoinist.com/brian-armstrong-coinbase-ethereum/)).

Το ETC ενημερώθηκε για να λύσει το πρόβλημα της επανάληψης συναλλαγών στις 2017-01-13 ([Wikipedia](https://en.wikipedia.org/wiki/Ethereum_Classic)), με την αναβάθμιση [[die-hard]].
