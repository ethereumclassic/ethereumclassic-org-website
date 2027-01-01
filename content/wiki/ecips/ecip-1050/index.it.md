---
title: Codici di stato
summary: I codici di stato di FISSION, un insieme condiviso di codici di risultato da un byte per smart contract, sul modello degli stati HTTP, Final come buona pratica di ETC.
translation: machine
---

Brooklyn Zelenka e Boris Mann di FISSION hanno scritto ECIP-1050 nel dicembre 2018. I contratti restituiscono un byte di stato come primo valore di ritorno. Il nibble alto indica una categoria (generico, permessi, ricerca o corrispondenza, negoziazione, disponibilità e altre) e il nibble basso un motivo, come fallimento, successo o in attesa, così che altri contratti possano reagire senza l'intervento umano e i wallet possano mostrare messaggi tradotti.

I codici affiancano `revert` con motivo e non richiedono modifiche al protocollo. ECIP-1050 è un ECBP (buona pratica) e il suo stato è Final.
