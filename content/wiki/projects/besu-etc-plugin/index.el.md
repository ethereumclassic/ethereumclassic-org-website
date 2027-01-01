---
summary: Plugin που προσθέτει τους κανόνες του πρωτοκόλλου Ethereum Classic στο Hyperledger Besu, ώστε το Besu να μπορεί να συγχρονίζει και να επικυρώνει το ETC.
translation: machine
---

Το Betc είναι το Besu ETC Plugin. Προσθέτει τους κανόνες του Ethereum Classic και του Mordor στο [Besu](https://github.com/hyperledger/besu), έναν client του Ethereum γραμμένο σε Java. Χρειάζεται σημεία επέκτασης που το upstream Besu δεν διαθέτει, γι' αυτό τα αρχεία διανομής περιέχουν ένα Besu χτισμένο από το fork [besu-etc/besu](https://github.com/besu-etc/besu).

Η έκδοση 26.6.1-etc κυκλοφόρησε στις 2026-07-03 και καλύπτει τους κανόνες έως το Spiral. Βασίζεται στο Besu 26.6.1, την τελευταία σειρά πριν το Besu αφαιρέσει το Proof of Work. Μια προέκδοση του plugin πάνω σε νεότερο Besu, με δικούς της ελέγχους Proof of Work, βρίσκεται στην ίδια σελίδα. Καμία από τις δύο δεν υποστηρίζει ακόμη το Wasp ([ECIP-1132](https://ecips.ethereumclassic.org/ECIPs/ecip-1132)).
