---
title: Αναβαθμίσεις EVM και πρωτοκόλλου Spiral
summary: Το Meta ECIP του hard fork Spiral, που έφερε στο ETC αλλαγές EVM του Shanghai, όπως το PUSH0, στο μπλοκ 19.250.000 στις 2024-02-05.
translation: machine
---

Το ECIP-1109 δημιουργήθηκε στις 2023-05-10 από Christos Ziogas, [[diego-ll]] και [[meowsbits]] του [[etc-cooperative]]. Υιοθετεί τέσσερα EIP από την αναβάθμιση [[shanghai]] του Ethereum. Πρόκειται για τα EIP-3651 (warm COINBASE), EIP-3855 (το opcode PUSH0), EIP-3860 (όριο μεγέθους και μέτρηση gas για το initcode) και EIP-6049 (ειδοποίηση απόσυρσης για το SELFDESTRUCT).

Αφήνει εκτός το EIP-4399 (PREVRANDAO) και το EIP-4895 (αναλήψεις από το beacon chain), που εξαρτώνται από την απόδειξη συμμετοχής. Στο ETC το opcode 0x44 εξακολουθεί να επιστρέφει τη δυσκολία του μπλοκ.

Το Mordor ενεργοποίησε τις αλλαγές στο μπλοκ 9.957.000 τον Νοέμβριο 2023. Το mainnet ακολούθησε στο μπλοκ 19.250.000 στις 2024-02-05 01:37 UTC, με το [[core-geth]] v1.12.17 ως την έκδοση που περιείχε την υποστήριξη. Το MESS απενεργοποιήθηκε στο ίδιο μπλοκ βάσει του [[ecip-1110]]. Το ECIP είναι Final.
