---
title: Ευθυγράμμιση προδιαγραφής execution client (hard fork Olympia)
summary: Ένα προσχέδιο με τα EIP του execution layer των Cancun, Prague και Osaka που θα υιοθετούσαν οι clients του ETC, αφήνοντας εκτός τις αλλαγές στην αγορά τελών, στα blobs και στην απόδειξη συμμετοχής.
translation: machine
---

Το ECIP-1121 δημιουργήθηκε στις 2025-12-14 με συντάκτη το «Ethereum Classic Community». Αυτοαποκαλείται το συμπλήρωμα του execution layer για το σύνολο επιλογών του Olympia, τα ECIP 1111 έως 1120.

Παραθέτει EIP από τις αναβαθμίσεις [[cancun]], [[prague]] και [[fusaka]] του Ethereum που δεν χρειάζονται απόδειξη συμμετοχής ή blobs. Ανάμεσά τους είναι η transient storage (EIP-1153), το MCOPY (EIP-5656), η αλλαγή του SELFDESTRUCT στο EIP-6780, τα precompiles BLS12-381 και secp256r1 (EIP-2537, EIP-7951), οι συναλλαγές set-code (EIP-7702), τα ιστορικά hash μπλοκ στην κατάσταση (EIP-2935), το opcode CLZ (EIP-7939) και η μέθοδος RPC eth_config (EIP-7910). Τα EIP για blobs, όπως το EIP-4844, αναβάλλονται, τα EIP του beacon chain παραλείπονται, και τα EIP-1559 και EIP-3198 αφήνονται στα ECIP της αγοράς τελών.

Η ανάρτηση της 2026-03-30 για την αγορά τελών στο ιστολόγιο του ETC το περιγράφει ως «broadly non-controversial» (σε γενικές γραμμές μη αμφιλεγόμενο) και ικανό να προχωρήσει ανεξάρτητα από τη συζήτηση για το θησαυροφυλάκιο. Τα μπλοκ ενεργοποίησης είναι TBD, και είναι Draft. Το [[ecip-1130]] καλύπτει παρόμοιο έδαφος με στενότερο σύνολο.
