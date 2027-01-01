---
title: Αποσύρεται η πρόταση Keccak του ECIP-1049
summary: Στις 2022-05-20 ο Bob Summerwill απέσυρε το ECIP-1049, την πρόταση μετάβασης της απόδειξης εργασίας του ETC από το Etchash στον Keccak-256, λόγω έλλειψης ενεργής εργασίας και σαφούς συναίνεσης.
caption: Η μετάβαση στον Keccak-256 αποσύρεται και το ETC μένει στο Etchash.
translation: machine
---

Ο [[bob-summerwill]] άνοιξε pull request στις 2022-05-20 για να αποσύρει το [[ecip-1049]], που θα αντικαθιστούσε το Etchash με τον Keccak-256. Έδωσε τρεις λόγους, ότι «δεν έχει γίνει καμία ενεργή εργασία πάνω σε αυτό εδώ και αρκετούς μήνες», ότι «δεν υπάρχει σαφής συναίνεση για την ενεργοποίηση της δυνατότητας» και ότι «χάσαμε επίσης το τρένο για να κάνουμε τη μετάβαση πριν από το γεγονός “The Merge” του Ethereum και την αναμενόμενη πλημμύρα hashrate προς το ETC» ([PR 486](https://github.com/ethereumclassic/ECIPs/pull/486)). Ο επιμελητής των ECIP [[r0n1n]] το έκανε merge στις 21:35 UTC. Δύο λεπτά αργότερα ο r0n1n έκλεισε το [pull request 465](https://github.com/ethereumclassic/ECIPs/pull/465), το οποίο είχε ανοίξει στις 2022-02-20 για να μεταφέρει το ECIP σε Rejected.

Συγγραφείς του είναι οι [[antsankov]] και Summerwill, και χρονολογείται από τις 2019-01-08 ([ECIP-1049](https://ecips.ethereumclassic.org/ECIPs/ecip-1049)). Στην Core Devs Call 22 ο Tsankov παραιτήθηκε από τον ρόλο του υποστηρικτή της πρότασης και ανέλαβε ο Summerwill, με χρόνο στη διάθεσή του για να ευθυγραμμίσει το κείμενο με το ECIP-1000. Τα πρακτικά της κλήσης χαρακτηρίζουν «την τεκμηριωμένη έλλειψη συναίνεσης» ως «τον ελέφαντα στο δωμάτιο» ([ethereumclassic.org](https://ethereumclassic.org/blog/2022-02-23-core-devs-call-22-ecip-1049-call-results)). Έναν μήνα αργότερα μια ανάρτηση προς τους εξορύκτες Ethash ανέφερε ότι, μέσω εκείνης της κλήσης, το δίκτυο «σηματοδοτεί δημόσια τη συνεχή υποστήριξη του αλγορίθμου εξόρυξης ETChash για το ορατό μέλλον» ([ethereumclassic.org](https://ethereumclassic.org/blog/2022-03-18-etc-welcomes-ethash-miners)).
