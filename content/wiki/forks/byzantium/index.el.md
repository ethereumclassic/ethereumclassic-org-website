---
title: Byzantium
summary: Η αναβάθμιση του Ethereum του 2017 που πρόσθεσε τα REVERT, STATICCALL και precompiles για zk. Το ETC υιοθέτησε τις αλλαγές της στο EVM με το Atlantis το 2019, χωρίς την καθυστέρηση της βόμβας ή τη μείωση της ανταμοιβής.
caption: REVERT, STATICCALL και precompiles για zk-SNARKs.
translation: machine
---

Το Byzantium ενεργοποιήθηκε στο Ethereum στο μπλοκ 4.370.000 στις 2017-10-16. Πρόσθεσε τα opcodes `REVERT`, `RETURNDATASIZE`, `RETURNDATACOPY` και `STATICCALL`, precompiles για πράξεις στην καμπύλη `alt_bn128` και για ύψωση σε δύναμη modulo, κωδικούς κατάστασης στα receipts και έναν τύπο δυσκολίας που υπολογίζει τα uncles. Το EIP-649 μετέθεσε τη βόμβα δυσκολίας και μείωσε την ανταμοιβή μπλοκ από 5 σε 3 ETH.

Το Ethereum Classic υιοθέτησε τις αλλαγές στο EVM και στα receipts, καθώς και το EIP-100, στο [[atlantis]] στο μπλοκ 8.772.000 στις 2019-09-12 ([[ecip-1054]]). Το EIP-649 δεν ήταν μέρος του. Το ETC είχε ήδη αφαιρέσει τη βόμβα του ([[defuse-difficulty-bomb]]) και καθορίζει τις ανταμοιβές σύμφωνα με τη νομισματική του πολιτική ([[ecip-1017]]).
