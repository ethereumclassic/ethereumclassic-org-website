---
title: Wijzigingen voor de lange termijn in de gaskosten van IO-zware bewerkingen om spamaanvallen met transacties te beperken
summary: Bracht de herprijzing van gas voor IO-zware opcodes uit EIP-150 naar ETC na de spamaanvallen van 2016. Actief geworden bij blok 2,500,000 op 2016-10-25 in de Gas Reprice-fork.
translation: machine
---

In oktober 2016 werden zowel Ethereum als Ethereum Classic getroffen door transactiespam die te laag geprijsde opcodes gebruikte om het synchroniseren van nodes en de blokverwerking te vertragen. Ethereum reageerde met EIP-150 bij blok 2,463,000 in [[tangerine-whistle]]. ECIP-1015, geschreven door [[cody-burns]] en aangemaakt op 2016-10-25, nam dezelfde gaswijzigingen over voor ETC via het eigen proces, op een apart blok.

De fork werd actief bij blok 2,500,000 op 2016-10-25. De [aankondiging](https://ethereumclassic.org/blog/2016-10-17-gas-reprice-hard-fork) vroeg node-operators om Classic geth of Parity te draaien, omdat geth 1.4.18 van de Ethereum Foundation de vlag `--oppose-dao-fork` niet correct verwerkte bij het ETH-forkblok. Het was de eerste hard fork van ETC na de DAO-splitsing. Zie [[gas-reprice]].
