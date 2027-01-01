---
title: Το Hyperledger Besu προσθέτει το ETC
summary: Μεταξύ 2019-11-08 και 2019-11-15 το Hyperledger Besu έκανε merge τέσσερα pull request της ChainSafe για το Ethereum Classic, που κυκλοφόρησαν στο Besu 1.3.5 στις 2019-11-20.
caption: Ο client σε Java ενσωματώνει την υποστήριξη ETC από τη ChainSafe.
translation: machine
---

Στις 2019-09-10 ο [[bob-summerwill]] ανακοίνωσε ότι το [[etc-cooperative]] «χρηματοδοτεί τη ChainSafe για να υλοποιήσει υποστήριξη του Ethereum Classic στον κώδικα του Hyperledger Besu» ([Bob Summerwill](https://medium.com/@bobsummerwill/etc-support-in-hyperledger-besu-d70551830a24)). Ο κώδικας προήλθε από τον Edward Mack σε branches της [[chainsafe]]. Το PR 176, που έγινε merge στις 2019-11-08, πρόσθεσε «ανάγνωση ρυθμίσεων για το δίκτυο classic και το δοκιμαστικό δίκτυο kotti» και έναν έλεγχο peers για το μπλοκ του fork του DAO ([PR 176](https://github.com/besu-eth/besu/pull/176)). Ακολούθησαν τα forks του ETC. Το [[die-hard|DieHard]] (ECIP-1010 και ECIP-1015) έγινε merge στις 2019-11-12 ([PR 177](https://github.com/besu-eth/besu/pull/177)), το [[gotham]] με τη νομισματική πολιτική του ECIP-1017 στις 2019-11-13 ([PR 178](https://github.com/besu-eth/besu/pull/178)) και το [[atlantis]] στις 2019-11-15 ([PR 179](https://github.com/besu-eth/besu/pull/179)).

Το Besu 1.3.5, που δημοσιεύτηκε στις 2019-11-20, ανέφερε και τα τέσσερα με «ευχαριστίες στον edwardmack» ([έκδοση](https://github.com/besu-eth/besu/releases/tag/1.3.5)). Ο [[donald-mcintyre]] έγραψε αργότερα ότι «το ETC Cooperative χρηματοδότησε την ενσωμάτωση της υποστήριξης ETC στο κύριο λογισμικό του Hyperledger Besu, επομένως δεν πρόκειται για παράγωγη έκδοση του κύριου κώδικα, όπως είναι το Core Geth» ([ethereumclassic.org](https://ethereumclassic.org/blog/2023-01-10-hyperledger-besu-explained)).
