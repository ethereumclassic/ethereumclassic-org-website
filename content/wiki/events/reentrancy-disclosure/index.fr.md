---
title: Des appels récursifs révélés dans des contrats Ethereum
summary: Peter Vessenes a décrit comment un contrat pouvait être appelé de nouveau avant d’avoir fini de mettre à jour son solde.
translation: machine
---

Un transfert d’ether pouvait donner la main au code du destinataire. Si l’expéditeur n’enregistrait le retrait qu’après le retour du transfert, le destinataire pouvait demander un nouveau retrait sur le même solde.
