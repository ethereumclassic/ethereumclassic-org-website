---
title: Η Core Devs Call 14 στέλνει το MESS για δοκιμή
summary: Στις 2020-09-25 η Core Devs Call 14 μετέφερε το ECBP-1100 (MESS) σε active με μπλοκ δοκιμής στο Mordor, ενώ τα PirlGuard και VeriBlock παραλείφθηκαν και συζητήθηκαν η συγχωνευμένη εξόρυξη με το Bitcoin και το checkpointing.
aliases: [Core Devs Call 14]
caption: Το MESS πηγαίνει στο Mordor ύστερα από εβδομάδες κλήσεων για την άμυνα από επιθέσεις.
translation: machine
---

Μετά τις επιθέσεις του Αυγούστου 2020 (ανάμεσά τους η [[attack-2020-08-c]]) οι core developers πραγματοποίησαν μια σειρά κλήσεων. Μια κλήση για το θησαυροφυλάκιο στις 2020-08-13 είχε στην ημερήσια διάταξη την πρόταση θησαυροφυλακίου της IOHK ([ethereumclassic.org](https://ethereumclassic.org/blog/2020-08-13-core-devs-call-treasury-discussions-initial/)). Κλήσεις στις 2020-08-20 και 2020-08-28 ασχολήθηκαν με αλλαγές του αλγορίθμου εξόρυξης και άλλες προτάσεις για τις επιθέσεις 51%. Στις 2020-08-28 το RandomX απορρίφθηκε, οι προτάσεις Keccak256 και SHA3 πέρασαν σε last call και το checkpointing ([[ecip-1097]]) παραλείφθηκε επειδή η IOHK δεν παρευρέθηκε ([GitHub](https://github.com/ethereumclassic/ECIPs/issues/333)). Τα [[etc-labs]] πρότειναν το δικό τους σχέδιο αμυντικής εξόρυξης και ένα «σύστημα διαιτησίας οριστικότητας» με την ονομασία Permapoint ([The Block](https://www.theblock.co/news/business/2020-08-20-etc-labs-strategy-51-pct-attacks-75437)).

Η Call 14 συνεδρίασε στις 16:00 UTC στις 2020-09-25. Ο [[talha-cross]] δημοσίευσε τα πρακτικά.

> Το ECBP 1100 επιδείχθηκε στο testnet «messnet», περνά σε «active» με αριθμό μπλοκ στο mordor για δοκιμή, η απόφαση για το mainnet εξαρτάται από την πρόοδο στο testnet, ακόμη χωρίς αριθμό μπλοκ για το mainnet

Το PirlGuard ([[ecip-1092]]) «παραλείφθηκε, κανείς δεν μίλησε υπέρ του». Το VeriBlock ([[ecip-1094]]) παραλείφθηκε ώσπου να γίνει μια παρουσίαση την επόμενη εβδομάδα. Συζητήθηκε η συγχωνευμένη εξόρυξη με το Bitcoin ([[ecip-1096]]). Το checkpointing «απαιτεί είτε hardfork είτε προαιρετικά soft fork, θα έπρεπε να επιλέξουμε αξιόπιστα μέρη για την επιτροπή» ([ethereumclassic.org](https://ethereumclassic.org/blog/2020-09-25-core-devs-call-51-attack-solutions/)). Το [[ecip-1099]] παρέμεινε σε last call με νέους αριθμούς μπλοκ ([GitHub](https://github.com/ethereumclassic/ECIPs/issues/362)). Το MESS έφτασε στο mainnet στις 2020-10-11 ([[mess-on]]).
