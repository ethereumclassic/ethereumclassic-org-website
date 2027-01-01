---
title: Rivelate le chiamate ricorsive nei contratti Ethereum
summary: Peter Vessenes ha descritto come un contratto potesse essere richiamato prima di aver finito di aggiornare il proprio saldo.
translation: machine
---

Un trasferimento di ether poteva cedere il controllo al codice del destinatario. Se il mittente registrava il prelievo solo dopo il ritorno del trasferimento, il destinatario poteva richiedere un altro prelievo sullo stesso saldo.
