---
title: Fork 2 (Stinger) Frame transactions και αναβαθμίσεις πρωτοκόλλου
summary: Προσχέδιο Meta ECIP για το hard fork Stinger, που προσθέτει τις frame transactions και τα EIP που χρειάζονται, ώστε οι λογαριασμοί του ETC να μπορούν να περάσουν σε μετακβαντικές υπογραφές.
translation: machine
---

Το ECIP-1133 δημιουργήθηκε στις 2026-12-05 από [[cody-burns]], [[diego-ll]] και [[istora-mandiri]]. Ορίζει το hard fork [[stinger]], που φέρνει στο ETC το EIP-8141, τις frame transactions, με τη μορφή που το ενεργοποιεί το Ethereum στο [[hegota]].

Σε μια frame transaction, η συναλλαγή εγκρίνεται από τον κώδικα του ίδιου του λογαριασμού ή από έναν verifier στο πρωτόκολλο. Το EIP-8141 ορίζει δύο verifiers, το secp256k1 και το μετακβαντικό σχήμα leanSPHINCS. Το EIP-7851 επιτρέπει σε έναν λογαριασμό να απενεργοποιήσει το κλειδί του ECDSA, και η αλλαγή είναι μονόδρομη.

Τα άλλα δέκα EIP είναι τα EIP-2780, EIP-7623, EIP-7708, EIP-7778, EIP-7825, EIP-7928, EIP-7976, EIP-8037, EIP-8038 και EIP-8246. Οκτώ από αυτά προέρχονται από την αναβάθμιση Amsterdam του Ethereum, μέρος του [[glamsterdam]].

Το fork απαιτεί τα [[ecip-1132|ECIP-1132]] και [[ecip-1131|ECIP-1131]]. Οι συντάκτες του περιμένουν ότι θα αλλάξει πριν βγει από το Draft, επειδή τα προσχέδια του Ethereum που ακολουθεί αλλάζουν ακόμη. Τα μπλοκ ενεργοποίησης για Mordor και mainnet είναι TBD.
