---
title: Το The DAO αδειάζει
caption: Ένα σφάλμα reentrancy μεταφέρει περίπου 3,6 εκατομμύρια ETH (και ETC) έξω από το The DAO.
summary: Ένα σφάλμα reentrancy επιτρέπει σε έναν επιτιθέμενο να μεταφέρει περίπου 3,6 εκατομμύρια ETH από το The DAO σε ένα θυγατρικό DAO.
aliases: [Η παραβίαση του The DAO]
location: Διαδικτυακά
translation: machine
---

Στις 2016-06-17, ξεκινώντας από το μπλοκ 1718497, ένας επιτιθέμενος κάλεσε αναδρομικά τη συνάρτηση split του The DAO μέσα από την ίδια και συγκέντρωσε ether πολλές φορές σε κάθε συναλλαγή. Περίπου 3,6 εκατομμύρια ETH, σχεδόν το ένα τρίτο του ether στο The DAO, μεταφέρθηκαν σε ένα θυγατρικό DAO στη διεύθυνση `0x304a554a310c7e546dfe434669c62820b7d83490` ([Wikipedia](https://en.wikipedia.org/wiki/The_DAO)).

Οι κανόνες του θυγατρικού DAO κλείδωναν τα κεφάλαια για περίπου 27 ημέρες. Η ανάρτηση του Ethereum Foundation την ίδια ημέρα πρότεινε ένα soft fork που θα μπλόκαρε τις αναλήψεις, «ΧΩΡΙΣ ΚΑΝΕΝΑ ROLLBACK» ([Ethereum Foundation](https://blog.ethereum.org/2016/06/17/critical-update-re-dao-vulnerability)). Ένα κενό άρνησης υπηρεσίας βύθισε το soft fork και το Foundation κυκλοφόρησε αντ' αυτού ένα hard fork ([[dao-fork]]) στο μπλοκ 1.920.000 στις 2016-07-20. Η αλυσίδα που δεν το υιοθέτησε συνέχισε ως Ethereum Classic.
