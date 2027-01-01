---
summary: Client σε Rust για το Ethereum Classic και το Mordor, χτισμένος πάνω στο μη τροποποιημένο upstream Reth, με δικό του συγχρονισμό Proof of Work, εξόρυξη και κανόνες ETC.
translation: machine
---

Το Retc τρέχει το Ethereum Classic και το Mordor πάνω στο [Reth](https://github.com/paradigmxyz/reth), έναν client του Ethereum γραμμένο σε Rust. Το Reth δεν έχει Proof of Work, οπότε το Retc φέρνει δικό του συγχρονισμό, δικούς του ελέγχους Etchash και εξόρυξη και αφήνει τον κώδικα του Reth ανέπαφο. Διατίθεται με τις άδειες Apache 2.0 και MIT.

Το έργο το χαρακτηρίζει νέο κώδικα που πρέπει να θεωρείται πειραματικός. Η πρώτη έκδοση, η v0.1.0, κυκλοφόρησε στις 2026-12-31 με εκτελέσιμα για Linux και για Mac με Apple silicon. Για να χτιστεί από τον πηγαίο κώδικα χρειάζεται Rust 1.100 ή νεότερη. Δεν έχει snap sync. Ένας κόμβος είτε εκτελεί ξανά την αλυσίδα από το genesis είτε ξεκινά από ένα snapshot που δημοσιεύει το έργο, με `retc download`.

Οι εξορύκτες συνδέονται μέσω των `eth_getWork` και `eth_submitWork`. Οι κανόνες του Wasp ([ECIP-1132](https://ecips.ethereumclassic.org/ECIPs/ecip-1132)) βρίσκονται στον κλάδο `forks/wasp`. Η [σελίδα PQAI](/pqai/#retc) έχει τις εντολές.
