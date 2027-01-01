---
title: Η IOHK επανεκκινεί το Mantis
summary: Στις 2020-12-09 η IOHK κυκλοφόρησε το Mantis v3.2.1 και ένα νέο πορτοφόλι Mantis, την τελευταία από τρεις εκδόσεις αναβίωσης που δοκίμασαν πρωτότυπα checkpointing και ενός πρωτο-θησαυροφυλακίου για το ETC.
aliases: [Αναβίωση του Mantis]
caption: Ο client της IOHK σε Scala επιστρέφει με checkpointing και θησαυροφυλάκιο.
translation: machine
---

Το [[iohk-mantis]] δημοσίευσε την v3.2.1 στις 10:56 UTC στις 2020-12-09, «την τρίτη από τη σειρά τριών φάσεων των εκδόσεων αναβίωσης του Mantis, που θα δοκιμάσουν πρωτότυπη μορφή θησαυροφυλακίου και checkpointing στο δίκτυο του ETC» ([GitHub](https://github.com/input-output-hk/mantis/releases/tag/v.3.2.1)). Η πρώτη φάση, η v3.0.0, είχε βγει στις 2020-10-22 ([GitHub](https://github.com/input-output-hk/mantis/releases/tag/v3.0.0)).

Η ανάρτηση της IOHK από τη Niamh Ahern ανέφερε έναν client, ένα [[mantis-wallet-wallet]] με γραφικό περιβάλλον για το mainnet, το Sagano και το Mordor, ένα faucet και έναν explorer, και παρέπεμπε τους αναγνώστες σε μια εκδήλωση παρουσίασης στο Crowdcast με «κεντρική ομιλία του Charles Hoskinson». Περιέγραφε το checkpointing ([[ecip-1097]]), όπου «μια έμπιστη αρχή μπορεί να επιλέξει το μπλοκ στο οποίο θα εκδώσει ένα checkpoint», και ένα πρωτο-θησαυροφυλάκιο ([[ecip-1098]]) ([IOHK](https://iohk.io/en/blog/posts/2020/12/09/the-new-mantis-bringing-security-and-stability-to-the-ethereum-classic-ecosystem-1/)).

> Η πρόταση προβλέπει να διανέμεται το 80% των υφιστάμενων ανταμοιβών εξόρυξης στους εξορύκτες και το 20% στο έξυπνο συμβόλαιο του πρωτο-θησαυροφυλακίου.

Το ECIP-1098 αποσύρθηκε αργότερα ([[ecip-1098-withdrawn]]). Το 2025 η [[chippr-robotics]] έκανε fork του κώδικα ως [[fukuii]], του οποίου το README αναφέρει ότι η IOHK «έφτιαξε το Mantis ως client σε Scala για το δίκτυο Ethereum Classic και έπειτα το εγκατέλειψε» ([GitHub](https://github.com/chippr-robotics/fukuii)).
