---
title: Πρωτόκολλο συναίνεσης proof-of-authority Clique
summary: Η συναίνεση proof-of-authority Clique, που υιοθετήθηκε το 2019 από το EIP-225 του Ethereum για το testnet Kotti του ETC, κοινό για πολλούς clients.
translation: machine
---

Το Clique γράφτηκε από Péter Szilágyi για το go-ethereum ως [EIP-225](https://github.com/ethereum/EIPs/issues/225), μετά τις επιθέσεις spam στο testnet απόδειξης εργασίας Ropsten του Ethereum το 2017. Οι εξουσιοδοτημένοι υπογράφοντες σφραγίζουν μπλοκ με τη σειρά και ψηφίζουν για την προσθήκη ή την απομάκρυνση άλλων υπογραφόντων, χρησιμοποιώντας υπάρχοντα πεδία της κεφαλίδας, ώστε οι clients να μπορούν να το προσθέσουν με λίγο κώδικα.

Στις 2019-01-07 [[talha-cross]] άνοιξε το [PR 7](https://github.com/ethereumclassic/ECIPs/pull/7) για να υιοθετηθεί ως ECIP-1048 «in preparation of the Kotti cross-client proof-of-authority testnet» (ως προετοιμασία του testnet proof-of-authority Kotti για πολλούς clients). Συγχωνεύθηκε στις 2019-01-14 και είναι Final. Το testnet [[kotti|Kotti]] λειτουργεί με αυτό.
