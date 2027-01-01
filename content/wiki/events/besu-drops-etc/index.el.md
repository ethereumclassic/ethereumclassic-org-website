---
title: Το Besu εγκαταλείπει το Ethereum Classic
summary: Το Besu 26.2.0, που κυκλοφόρησε στις 2026-03-05, αφαίρεσε την υποστήριξη για Ethereum Classic και Mordor, αφού το 25.12.0 την είχε χαρακτηρίσει παρωχημένη μαζί με την απόδειξη εργασίας στις 2025-12-12.
caption: Το Besu 26.2.0 αφαιρεί την υποστήριξη Classic και Mordor.
translation: machine
---

Οι συντηρητές του Besu ανακοίνωσαν στις 2024-09-24 ότι η συναίνεση απόδειξης εργασίας «στοχεύεται για εξορθολογισμό και απόσυρση» και συνέστησαν ένα plugin σε όποιον ήθελε να τη διατηρήσει, ενώ «δεν δεσμεύονταν να δημιουργήσουν αυτά τα plug-ins» ([LF Decentralized Trust](https://www.lfdecentralizedtrust.org/blog/sunsetting-tessera-and-simplifying-hyperledger-besu)). Στις 2025-11-18 ένα issue περιέγραψε την αφαίρεση του ETC mainnet (network ID 61) και του Mordor (network ID 7), με την παραδοχή ότι «κανένας χρήστης δεν βασίζεται στο Besu για τα δίκτυα του Ethereum Classic» ([issue 9460](https://github.com/besu-eth/besu/issues/9460)). Η έκδοση 25.12.0 της 2025-12-12 σήμανε την υποστήριξη Classic και Mordor ως παρωχημένη ([25.12.0](https://github.com/besu-eth/besu/releases/tag/25.12.0)).

Η αφαίρεση έγινε merge στις 2026-02-09 με το pull request 9671 ([PR 9671](https://github.com/besu-eth/besu/pull/9671)). Το Besu 26.2.0 την κυκλοφόρησε στις 2026-03-05, αναφέροντας στις αλλαγές που σπάζουν τη συμβατότητα ότι «η υποστήριξη ETC Classic στο Besu αφαιρείται. Αυτό περιλαμβάνει όλα τα hardforks που σχετίζονται με το ETC, μαζί με τα Mordor και Spiral» ([26.2.0](https://github.com/besu-eth/besu/releases/tag/26.2.0)). Το Besu υποστήριζε το ETC από το 2019 ([[besu-adds-etc]]).

Η υποστήριξη ETC για το Besu συνεχίστηκε στο [[besu-etc-plugin]], ένα plugin του οποίου η πρώτη σταθερή έκδοση, η 26.6.1-etc, βγήκε στις 2026-07-03, χτισμένη πάνω στο Besu 26.6.1 ([besu-etc-plugin](https://github.com/besu-etc/besu-etc-plugin/releases/tag/26.6.1-etc)).
