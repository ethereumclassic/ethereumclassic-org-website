---
title: Οι επιθέσεις DoS της Σαγκάης φτάνουν στο ETC
summary: Από τις 2016-09-22 συναλλαγές spam με υποτιμολογημένα opcodes όπως το EXTCODESIZE επιβράδυναν το Ethereum και έπειτα το ETC, ώσπου το ETC τα ανατιμολόγησε στο πρώτο του hard fork στις 2016-10-25.
caption: Spam σε φθηνά opcodes καθηλώνει κόμβους και στις δύο αλυσίδες.
translation: machine
---

Στις 2016-09-22 ο [[jeffrey-wilcke]] του Ethereum Foundation είπε στους εξορύκτες «το δίκτυο δέχεται επίθεση». Οι συναλλαγές της επίθεσης καλούσαν το opcode EXTCODESIZE περίπου 50.000 φορές ανά μπλοκ. Κόστιζε λίγο gas αλλά ανάγκαζε τους κόμβους να διαβάζουν την κατάσταση από τον δίσκο, οπότε η επεξεργασία ορισμένων μπλοκ αργούσε πολύ ([Ethereum Foundation](https://blog.ethereum.org/2016/09/22/ethereum-network-currently-undergoing-dos-attack)). Ο [[christian-seberino]] έγραψε ότι οι επιθέσεις ξεκίνησαν γύρω στο συνέδριο προγραμματιστών στη Σαγκάη και συνεχίστηκαν για εβδομάδες, χρησιμοποιώντας υποτιμολογημένες εντολές όπως EXTCODESIZE, EXTCODECOPY, BALANCE, SLOAD, CALL και SUICIDE, και ότι τελικά το ETC δέχτηκε επίθεση με τον ίδιο τρόπο ([ethereumclassic.org](https://ethereumclassic.org/blog/2016-10-13-denial-of-service)).

Ο [[arvicco]] έγραψε στις 2016-10-17 ότι την προηγούμενη εβδομάδα και τα δύο δίκτυα είχαν καταστεί «σχεδόν άχρηστα». Ο συγχρονισμός επιβραδύνθηκε και σταμάτησε, έγκυρες συναλλαγές περίμεναν πολύ για να μπουν σε μπλοκ, και οι πλήρεις κόμβοι Parity και Geth κατέρρεαν. Οι διορθώσεις στους clients μπορούσαν να βοηθήσουν «μόνο ως ένα σημείο», οπότε το ETC χρειαζόταν ένα hard fork για να ανατιμολογήσει τις λειτουργίες, ενώ το Ethereum επέλεξε το μπλοκ 2.463.000 για το δικό του, το [[tangerine-whistle]] ([ethereumclassic.org](https://ethereumclassic.org/blog/2016-10-17-gas-reprice-hard-fork)).

Το fork του ETC, το [[gas-reprice]], τέθηκε σε λειτουργία στο μπλοκ 2.500.000, που εξορύχθηκε στις 2016-10-25 04:06 UTC ([Blockscout](https://etc.blockscout.com/block/2500000)). Το blog του έργου ανέφερε ότι δεν υπήρξε διάσπαση του δικτύου ([ethereumclassic.org](https://ethereumclassic.org/blog/2016-10-17-gas-reprice-hard-fork)).
