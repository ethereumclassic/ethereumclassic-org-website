---
title: Modifiche a lungo termine dei costi del gas per le operazioni ad alto uso di IO, per mitigare gli attacchi di spam di transazioni
summary: Ha portato su ETC la revisione dei prezzi del gas di EIP-150 per gli opcode ad alto uso di IO, dopo gli attacchi di spam del 2016. Attivato al blocco 2,500,000 il 2016-10-25 nel fork Gas Reprice.
translation: machine
---

Nell'ottobre 2016 sia Ethereum sia Ethereum Classic furono colpiti da uno spam di transazioni che sfruttava opcode dal prezzo troppo basso per rallentare la sincronizzazione dei nodi e l'elaborazione dei blocchi. Ethereum rispose con EIP-150 al blocco 2,463,000 in [[tangerine-whistle]]. ECIP-1015, scritto da [[cody-burns]] e creato il 2016-10-25, ha adottato per ETC le stesse modifiche al gas secondo il proprio processo, a un blocco distinto.

Il fork si è attivato al blocco 2,500,000 il 2016-10-25. L'[annuncio](https://ethereumclassic.org/blog/2016-10-17-gas-reprice-hard-fork) chiedeva agli operatori di nodi di usare Classic geth o Parity, perché geth 1.4.18 della Ethereum Foundation non gestiva correttamente l'opzione `--oppose-dao-fork` al blocco del fork di ETH. È stato il primo hard fork di ETC dopo la scissione della DAO. Vedi [[gas-reprice]].
