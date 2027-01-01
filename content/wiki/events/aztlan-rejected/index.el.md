---
title: Η αναβάθμιση Aztlán εγκαταλείπεται
summary: Στις 2020-02-26 μια κλήση των core developers συμφώνησε να απορριφθούν το Aztlán, η διόρθωση Phoenix και ένα patch για τα testnets, αφού τα προβλήματα του EIP-2200 άφησαν και τα δύο testnets χαλασμένα, και να γραφτεί το Phoenix από την αρχή.
caption: Σφάλματα του EIP-2200 βυθίζουν το Aztlán και το Phoenix ξεκινά από την αρχή.
translation: machine
---

Το Aztlán ([[ecip-1061]]) έφερε στο ETC το EIP-2200 χωρίς το EIP-1884 και ενεργοποιήθηκε στα testnets [[mordor|Mordor]] και [[kotti|Kotti]]. Έπειτα οι διορθώσεις άρχισαν να συσσωρεύονται. Στις 2020-02-20 ο [[meowsbits]] εξέθεσε την αλληλουχία των γεγονότων. Το [[ecip-1078]] αντικατέστησε το EIP-2200 με τα EIP-1283 και EIP-1706, ο Greg θεωρούσε ότι το EIP-2200 είχε υλοποιηθεί λανθασμένα στα go-ethereum, Multi-Geth και Parity, οι clients διορθώθηκαν και η διόρθωση «θα χαλούσε τα Kotti και Mordor», οπότε το [[ecip-1086]] πρότεινε μια ειδική ρύθμιση για τα testnets ([meowsbits](https://gist.github.com/meowsbits/ddf54e7cb225e7f89b3ed0b7d92b8a37)).

> Οπότε τώρα, κανείς δεν ξέρει με βεβαιότητα τι υποτίθεται ότι έπρεπε να κάνει το EIP2200

Στις 2020-02-21 ο [[talha-cross]] άνοιξε pull request για την απόρριψη και των τριών «λόγω ανησυχιών για την ασφάλεια και τη σταθερότητα, και για να προχωρήσουμε γράφοντας μια πρόταση phoenix από την αρχή» ([GitHub](https://github.com/ethereumclassic/ECIPs/pull/297)). Η κλήση έγινε στο Discord στις 13:00 UTC στις 2020-02-26 ([ethereumclassic.org](https://ethereumclassic.org/blog/2020-02-26-core-devs-call-phoenix-upgrade-from-scratch/)). Τα πρακτικά της καταγράφουν «γενική συμφωνία για την απόρριψη των aztlan (1061), phoenix fix (1078) και testnet fix (1086)», πρόχειρη συναίνεση για τη μετάβαση του [[ecip-1088]] σε last call και testnets που «επιστρέφουν στην αλυσίδα agharta» ([GitHub](https://github.com/ethereumclassic/ECIPs/issues/298)). Ο [[yaz-khoury]] έκανε merge την απόρριψη στις 15:16 UTC ([GitHub](https://github.com/ethereumclassic/ECIPs/pull/297)). Το νέο fork [[phoenix]] ορίστηκε αργότερα για το μπλοκ 10.500.839 του mainnet ([GitHub](https://github.com/ethereumclassic/ECIPs/issues/298)).
