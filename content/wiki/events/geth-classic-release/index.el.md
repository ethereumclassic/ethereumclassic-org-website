---
title: Κυκλοφορεί το Geth Classic
summary: Στις 2026-07-04 βγήκε το Geth Classic v1.17.3-etc.1, η πρώτη σταθερή έκδοση ενός νέου client του ETC, που χτίστηκε ως ένα ελάχιστο fork απόδειξης εργασίας του upstream go-ethereum.
aliases: [Geth Classic v1.17.3-etc.1]
caption: Ένας νέος client του ETC ως fork του upstream go-ethereum.
translation: machine
---

Το [[geth-classic]] v1.17.3-etc.1 δημοσιεύτηκε στις 2026-07-04 στις 22:35 UTC, η πρώτη έκδοση του έργου που δεν σημειώθηκε ως προκαταρκτική. Μια προκαταρκτική έκδοση v1.16.8-etc.1 είχε βγει στις 2026-03-31, και η v1.17.4-etc.1 ακολούθησε στις 2026-08-02 ([εκδόσεις](https://github.com/go-ethereum-classic/go-ethereum-classic/releases)).

Ο [[diego-ll]] παρουσίασε τον client στην [[community-call-55]] στις 2026-06-26. Τον περιέγραψε ως ένα καινούργιο fork του upstream go-ethereum με «περίπου εννέα» commits πάνω σε μια επιλεγμένη έκδοση, που επαναφέρουν την απόδειξη εργασίας και τις ιδιαιτερότητες του ETC, όπως τη νομισματική πολιτική και τα μπλοκ ενεργοποίησης των hard fork, με το [[core-geth]] ως την πηγή αλήθειας. Ο κώδικας απόδειξης εργασίας που διέγραψε το go-ethereum μετά το «The Merge» χρειάστηκε να αναβιώσει ώστε να μεταγλωττίζεται με τη σύγχρονη αρχιτεκτονική. Είπε ότι το core-geth θα μπορούσε με τον καιρό να αποσυρθεί υπέρ του Geth Classic, αλλά ότι θα συνέχιζε να συντηρεί το core-geth και δεν θα ανάγκαζε κανέναν να μεταβεί. Δοκιμαζόταν μια μονόδρομη μετάβαση της βάσης δεδομένων από το core-geth στο Geth Classic ([Community Call 55](https://github.com/ethereumclassic/community-calls/blob/main/calls/20260626_055.md)).
