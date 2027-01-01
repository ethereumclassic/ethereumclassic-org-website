---
title: Testnet Astor
summary: Ένα πειραματικό testnet για απόδειξη εργασίας με Keccak-256, την αλλαγή εξόρυξης που προτείνεται στο ECIP-1049, με chain ID 212 στο Hyperledger Besu από το 2021 μέχρι που το Besu το κατάργησε το 2023.
translation: machine
---

Το Astor ήταν ένα testnet για εξόρυξη με Keccak-256 (SHA3) στη θέση του Ethash, την αλλαγή που προτείνει το [[ecip-1049]]. Η [ανάρτηση για την εκκίνηση του Mordor](https://ethereumclassic.org/blog/2019-10-04-mordor-testnet-launch) το περιλαμβάνει στα testnets του ETC του 2019.

> Genesis 2019, απόδειξη εργασίας SHA3, χωρίς υποστήριξη από clients, πειραματικό testnet

Το Hyperledger Besu πρόσθεσε μια διαμόρφωση Astor στις 2021-03-14 με chain ID 212 και το ECIP-1049 ενεργό από το μπλοκ genesis ([Besu PR 2017](https://github.com/besu-eth/besu/pull/2017)). Ένα pull request του Core-Geth για εξόρυξη Keccak περιείχε μια διαμόρφωση Astor με network ID και chain ID 212, και κλείστηκε χωρίς να συγχωνευθεί ([Core-Geth PR 369](https://github.com/etclabscore/core-geth/pull/369)). Οι σημειώσεις της κλήσης των core developers της 2022-02-23 αναφέρουν ότι η δουλειά βρισκόταν σε αυτό το σημείο.

> Η υποστήριξη για το Astor έχει ήδη ενσωματωθεί στο Besu. Υπάρχει ένα pull request για το core-Geth (και μπλοκ έχουν εξορυχθεί με επιτυχία στο Astor), αλλά χρειάζεται κάποια αναδιάρθρωση της αρχιτεκτονικής για να γίνει αρκετά καθαρό ώστε να ενσωματωθεί.

Το Besu αφαίρεσε το Astor μαζί με τα Ropsten, Kiln και Shandong στην 23.1.0, με αλλαγή που συγχωνεύθηκε στις 2023-01-02. Το changelog του τα χαρακτηρίζει παρωχημένα δίκτυα που πλέον χρειάζονται αρχείο genesis από τον χρήστη ([Besu PR 4869](https://github.com/besu-eth/besu/pull/4869)). Το ECIP-1049 αποσύρθηκε στις 2022-05-20 χωρίς να φτάσει στο mainnet, και το μητρώο ethereum-lists δίνει πλέον το chain ID 212 σε ένα άσχετο δίκτυο ([eip155-212](https://github.com/ethereum-lists/chains/blob/master/_data/chains/eip155-212.json)).
