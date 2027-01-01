---
title: Fusaka
summary: Η αναβάθμιση του Ethereum της 2025-12-03 που πρόσθεσε το PeerDAS, ένα όριο gas ανά συναλλαγή και το opcode CLZ. Το ECIP-1121, σε κατάσταση Draft, απαριθμεί τα EIP της στο execution layer για το ETC, χωρίς τα blobs.
caption: Οι κόμβοι παίρνουν δείγματα των blobs αντί να τα κατεβάζουν ολόκληρα.
translation: machine
---

Το Fusaka (Fulu στο consensus layer, Osaka στο execution layer) ενεργοποιήθηκε στο Ethereum στο μπλοκ 23.935.694 στις 2025-12-03 στις 21:49 UTC. Το EIP-7607 απαριθμεί τις αλλαγές του. Η κυριότερη είναι το PeerDAS (EIP-7594), όπου οι κόμβοι παίρνουν δείγματα των δεδομένων των blobs αντί να τα κατεβάζουν ολόκληρα. Άλλες είναι ένα όριο gas ανά συναλλαγή ίσο με 2^24 (EIP-7825), όρια και υψηλότερο κόστος gas για το `MODEXP` (EIP-7823, EIP-7883), ανώτατο μέγεθος μπλοκ 10 MiB (EIP-7934), το opcode `CLZ` (EIP-7939) και ένα precompile secp256r1 (EIP-7951).

Το Ethereum Classic δεν έχει ενεργοποιήσει το Fusaka. Το [[ecip-1121]], ένα Draft για την προτεινόμενη αναβάθμιση [[olympia]], απαριθμεί τα EIP-7825, EIP-7883, EIP-7910, EIP-7934, EIP-7935, EIP-7939 και EIP-7951 για τους clients του ETC. Αναβάλλει τα EIP για blobs, εξαιρεί το EIP-7917 ως σχετικό με το beacon και εξαιρεί το eth/69 (EIP-7642), επειδή καταργεί το total difficulty. Δεν ορίζει μπλοκ ενεργοποίησης.
