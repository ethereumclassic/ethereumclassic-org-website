---
summary: Il secondo dei due fork PQAI previsti su ETC. Aggiunge le frame transaction, che permettono a un account di usare firme post-quantistiche. L'obiettivo è il secondo trimestre del 2027.
caption: Gli account possono passare a firme post-quantistiche.
translation: machine
---

Stinger è il secondo fork del piano PQAI e segue [[wasp]]. A specificarlo è [[ecip-1133|ECIP-1133]], di [[cody-burns]], [[diego-ll]] e [[istora-mandiri]]. È una bozza che i suoi autori prevedono di modificare, e i suoi blocchi su Mordor e sulla mainnet sono TBD.

La sua parte principale è EIP-8141, le frame transaction, che Ethereum prevede per il suo aggiornamento [[hegota]]. Una frame transaction viene approvata dal codice dell'account stesso o da un verificatore presente nel protocollo, e uno dei due verificatori è leanSPHINCS, uno schema di firma post-quantistica. EIP-7851 permette a un account di disattivare per sempre la sua vecchia chiave ECDSA. Il passaggio è una scelta di ciascun account, e un account esistente può mantenere il proprio indirizzo.

Gli altri dieci EIP sono quelli da cui dipendono le frame transaction, per la maggior parte tratti dall'aggiornamento Amsterdam di Ethereum (vedi [[glamsterdam]]). Il costo in gas della creazione di stato è ancora una questione aperta, perché le cifre di Ethereum non si adattano al limite di gas per blocco di ETC, di circa 8 milioni.

L'obiettivo per Stinger è il secondo trimestre del 2027, e non può attivarsi prima di Wasp. ECIP-1133 lo tiene inoltre fuori da Mordor finché Ethereum non fissa la versione di EIP-8141 che attiverà.
