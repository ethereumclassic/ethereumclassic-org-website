---
title: Agharta
summary: Η αναβάθμιση του ETC της 2020-01-12 στο μπλοκ 9.573.000, που πρόσθεσε τα opcodes CREATE2, EXTCODEHASH και bit shift του Constantinople, χωρίς την αλλαγή SSTORE του EIP-1283.
caption: Οι αλλαγές του Constantinople, μαζί με το CREATE2.
translation: machine
---

Το Agharta έφερε στο Ethereum Classic τα opcodes του EVM από την αναβάθμιση Constantinople του Ethereum. Ενεργοποιήθηκε στο μπλοκ 9.573.000 στις 2020-01-12, όπως ορίζεται στο [[ecip-1056]] των meowsbits και Wei Tang.

Ενεργοποίησε τρία EIP. Το EIP-145 προσθέτει εντολές bit shift, το EIP-1014 προσθέτει το opcode `CREATE2` και το EIP-1052 προσθέτει το `EXTCODEHASH`. Ενσωμάτωσε επίσης την αλλαγή Petersburg του Ethereum, η οποία αφαίρεσε τον καθαρό υπολογισμό gas για το `SSTORE` του EIP-1283 αφού εντοπίστηκε ένα πρόβλημα reentrancy.

Προηγήθηκαν τα testnets. Το [[morden|Morden Classic]] αναβαθμίστηκε στο μπλοκ 5.000.381 στις 2019-11-13, το Mordor στο 301.243 στις 2019-11-20 και το Kotti στο 1.705.549 στις 2019-12-11.

Η ανακοίνωση: [Agharta Hard Fork Upgrade](/blog/2020-01-11-agharta-hard-fork-upgrade/).
