---
title: Testnet Kotti
summary: Ένα εκτός λειτουργίας testnet Clique proof-of-authority για το Ethereum Classic, που ξεκίνησε το 2018 και καταργήθηκε από το Core-Geth τον Ιούλιο του 2023.
translation: machine
---

Το Kotti ξεκίνησε τον Δεκέμβριο του 2018 ως μέρος της πρωτοβουλίας testnet Görli ([eth-classic/kotti](https://github.com/eth-classic/kotti)). Χρησιμοποιούσε proof of authority με Clique και περιγράφηκε ως το πρώτο δίκτυο PoA με υποστήριξη EVM που λειτουργούσε με διαφορετικούς clients ([ανάρτηση για την εκκίνηση του Mordor](https://ethereumclassic.org/blog/2019-10-04-mordor-testnet-launch)). Το νόμισμά του ήταν το Kotti Ether (KOT).

Τα hard forks του ETC ενεργοποιούνταν στο Kotti πριν από το mainnet, μαζί με το [[mordor]]. Το Core-Geth v1.12.4 όρισε το Mystique για το μπλοκ 5.578.000 στο Kotti τον Ιανουάριο του 2022 ([σημειώσεις έκδοσης](https://github.com/etclabscore/core-geth/releases/tag/v1.12.4)).

Το Core-Geth v1.12.13 κατάργησε την υποστήριξη του Kotti στις 2023-07-07 ([έκδοση](https://github.com/etclabscore/core-geth/releases/tag/v1.12.13), [PR 552](https://github.com/etclabscore/core-geth/pull/552)). Όσους εξακολουθούν να το συγχρονίζουν, οι σημειώσεις έκδοσης τους παραπέμπουν στην v1.12.12 ή στην v1.12.13 με εισαγόμενο genesis του Kotti. Το μητρώο αλυσίδων ethereum-lists σημειώνει την αλυσίδα 6 ως παρωχημένη, χωρίς RPC endpoints.
