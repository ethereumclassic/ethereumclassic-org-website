---
title: Το soft fork του DAO προτείνεται και εγκαταλείπεται
summary: Στις 2016-06-24 το Geth 1.4.8 και το Parity 1.2.0 επέτρεψαν στους εξορύκτες να ψηφίσουν ένα soft fork που θα πάγωνε τα κεφάλαια του DAO, και αφού στις 2016-06-28 αποκαλύφθηκε ένα κενό άρνησης υπηρεσίας, η ψηφοφορία απέτυχε στο μπλοκ 1.800.000.
aliases: [Soft fork DAO Wars]
caption: Οι εξορύκτες ψηφίζουν για το πάγωμα των κεφαλαίων του DAO και έπειτα το εγκαταλείπουν λόγω ενός κενού DoS.
translation: machine
---

Στις 2016-06-24 ο Péter Szilágyi ανακοίνωσε το Geth 1.4.8, με την κωδική ονομασία «DAO Wars», και είπε ότι το Parity 1.2.0 είχε παρόμοιο μηχανισμό. Οι εξορύκτες που εκκινούσαν το Geth με `--dao-soft-fork` χαμήλωναν τα όρια gas των μπλοκ «προς τα Pi εκατομμύρια», ενώ οι υπόλοιποι τα κρατούσαν στα 4,7 εκατομμύρια. Αν το καθοριστικό μπλοκ 1800000 είχε όριο gas 4M ή λιγότερο, οι ενημερωμένοι clients θα μπλόκαραν τις συναλλαγές DAO που αποδεσμεύουν κεφάλαια, για όλα τα DAO, αφήνοντας λίγους λογαριασμούς σε λευκή λίστα να τα επιστρέψουν ([Ethereum Foundation](https://blog.ethereum.org/2016/06/24/dao-wars-youre-voice-soft-fork-dilemma)). Το Coinfox παρέθεσε έναν χρήστη του Reddit που είπε «Δεν φαίνεται δυνατό να έχει δοκιμαστεί σωστά αυτό το πράγμα» ([Coinfox](https://www.coinfox.info/news/5791-ethereum-launches-voting-on-the-dao-soft-fork-fix)).

Στις 2016-06-28 οι Tjaden Hess, River Keefer και Emin Gün Sirer έδειξαν έναν τρόπο επίθεσης άρνησης υπηρεσίας. Με το fork, οι συναλλαγές που άγγιζαν ένα DAO «θα αποτυγχάνουν στην εκτέλεση αλλά δεν θα χρεώνεται gas» ([Hacking, Distributed](https://hackingdistributed.com/2016/06/28/ethereum-soft-fork-dos-vector/)). Την ίδια ημέρα μια ειδοποίηση ασφαλείας του Felix Lange έλεγε στους εξορύκτες να τρέχουν το geth 1.4.7, ή το 1.4.8 χωρίς το flag ([Ethereum Foundation](https://blog.ethereum.org/2016/06/28/security-alert-dos-vulnerability-in-the-soft-fork)). Το μπλοκ 1.800.000, που εξορύχθηκε στις 2016-06-30 16:38 UTC, έχει όριο gas 4.712.388, οπότε το fork δεν ενεργοποιήθηκε ([Blockscout](https://etc.blockscout.com/block/1800000)).

Το χρονολόγιο του ethereumclassic.org αναφέρει ότι οι εξορύκτες «αποφασίζουν γρήγορα να ΜΗΝ το χρησιμοποιήσουν», αφήνοντας «ένα αμφιλεγόμενο Hard Fork» ως την εναπομείνασα επιλογή ([ethereumclassic.org](https://ethereumclassic.org/knowledge/history/)). Αυτό έγινε το [[dao-fork]].
