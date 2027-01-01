---
title: Atlantis
summary: Η αναβάθμιση του ETC της 2019-09-12 στο μπλοκ 8.772.000, που πρόσθεσε τις αλλαγές των Spurious Dragon και Byzantium, μεταξύ των οποίων τα REVERT, STATICCALL και οι κωδικοί κατάστασης στα receipts.
caption: Φέρνει τις αλλαγές του EVM από το Byzantium.
translation: machine
---

Το Atlantis έφερε από το Ethereum στο Ethereum Classic τις αλλαγές των Spurious Dragon και Byzantium που εκκρεμούσαν. Ενεργοποιήθηκε στο μπλοκ 8.772.000 στις 2019-09-12, όπως ορίζεται στο [[ecip-1054]] του meowsbits.

Ενεργοποίησε δέκα EIP. Από το Spurious Dragon ήρθαν ο καθαρισμός του state trie (EIP-161) και το όριο μεγέθους του κώδικα συμβολαίου (EIP-170). Από το Byzantium ήρθαν τα opcodes `REVERT`, `RETURNDATASIZE`, `RETURNDATACOPY` και `STATICCALL`, τα precompiles `alt_bn128` και ύψωσης σε δύναμη modulo, οι κωδικοί κατάστασης συναλλαγών στα receipts (EIP-658) και μια προσαρμογή δυσκολίας που υπολογίζει τα uncles (EIP-100).

Τα χαρακτηριστικά του Constantinople έμειναν σκόπιμα εκτός, ώστε αυτές οι αλλαγές να δοκιμαστούν μόνες τους. Ακολούθησαν στο [[agharta]]. Πριν από το mainnet, το Atlantis έτρεξε στο [[kensington|Kensington]] στο μπλοκ 100, στο [[kotti]] στο 716.617 και στο [[morden|Morden Classic]] στο 4.729.274, τον Ιούνιο και τον Ιούλιο του 2019.

Η ανακοίνωση: [Atlantis Hard Fork Upgrade](/blog/2019-09-12-atlantis-hard-fork-upgrade/).
