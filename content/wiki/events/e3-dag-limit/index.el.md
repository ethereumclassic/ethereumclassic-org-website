---
title: Τα Antminer E3 βγαίνουν από το ETC καθώς μεγαλώνει το DAG
summary: Από τις 2020-02-21, όταν το ETC έφτασε στην εποχή Ethash 328 με DAG περίπου 3,56 GB, το Antminer E3 των 4 GB της Bitmain έπεσε από περίπου 180 MH/s σε 30 MH/s στο ETC ώσπου βγήκε νέο firmware στις 2020-03-17.
caption: Το DAG ξεπερνά τα 4 GB μνήμης του Antminer E3.
translation: machine
---

Η [[2miners]] άρχισε να λαμβάνει αναφορές για αργά rigs [[antminer-e3|Antminer E3]] στο ETC pool της την Παρασκευή 2020-02-21. Τα μηχανήματα έχουν ονομαστική απόδοση 180 MH/s, αλλά οι χρήστες έβλεπαν 30 MH/s, και «όλα τα pools του Ethereum Classic (ETC) στον κόσμο ανέφεραν την ίδια πτώση του hashrate», ενώ η εξόρυξη ETH δεν επηρεάστηκε. Το ETC βρισκόταν στην εποχή 328 και το ETH στην 318. Η υποστήριξη της Bitmain απάντησε ότι το «E3 miner είναι κάρτα γραφικών 4G» και ότι η «χωρητικότητα DDR έχει φτάσει στο ανώτατο όριο» ([2Miners](https://2miners.com/blog/antminer-e3-stops-mining-ethereum-classic-just-over-a-month-remaining-for-ethereum/)). Με 30.000 μπλοκ ανά εποχή, η εποχή 328 άνοιξε στο μπλοκ 9.840.000, που εξορύχθηκε στις 2020-02-21 22:41 UTC ([Blockscout](https://etc.blockscout.com/block/9840000)). Το CoinGeek υπολόγισε το DAG του ETC σε περίπου 3,56 GB, έναντι 3,48 GB στο Ethereum ([CoinGeek](https://coingeek.com/memory-limitations-prompt-bitmain-antminer-e3-to-halt-etc-support/)).

Η [[bitmain]] κυκλοφόρησε νέο firmware στις 2020-03-17, και η 2Miners το δοκίμασε και διαπίστωσε ότι το E3 μπορούσε ξανά να εξορύσσει ETC ([2Miners](https://2miners.com/blog/antminer-e3-stops-mining-ethereum-classic-just-over-a-month-remaining-for-ethereum/)). Το Cointelegraph ανέφερε ότι μια ανάρτηση στο blog της Bitmain στις 2020-03-30 έλεγε ότι το firmware επέκτεινε τη χρήση της μνήμης DDR και έδινε στο E3 τελικό κατά προσέγγιση ύψος μπλοκ 11.400.000, κρατώντας το στο Ether ως περίπου τον Οκτώβριο του 2020 ([Cointelegraph](https://cointelegraph.com/news/bitmains-antminer-e3-to-continue-mining-ether-with-new-update)).

Τον Σεπτέμβριο του 2020 το [[ecip-1099]] πρότεινε τον διπλασιασμό της διάρκειας της εποχής από 30.000 σε 60.000 μπλοκ, επειδή «οι GPU των 4GB καθίστανται παρωχημένες». Όρισε την ενεργοποίηση στο mainnet στο μπλοκ 11.700.000 ([ECIP-1099](https://ecips.ethereumclassic.org/ECIPs/ecip-1099)), την αναβάθμιση [[thanos]].
