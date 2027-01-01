---
summary: MESS, una regola di Core-Geth del 2020 con cui i nodi resistevano alle riorganizzazioni profonde dopo gli attacchi di agosto 2020. ECIP-1110 l'ha disattivata al blocco di Spiral nel 2024.
translation: machine
---

meowsbits ha proposto MESS il 2020-09-09, dopo gli attacchi del 51% di agosto 2020. Si basa su un principio, citato nell'ECIP.

> Le piccole riorganizzazioni sono normali e sane; quelle grandi sono sospette.

Un nodo che usa MESS confronta un segmento di catena proposto con il proprio in base alla difficoltà totale e al tempo trascorso dal loro antenato comune. Più a lungo il segmento concorrente è rimasto nascosto, più difficoltà aggiuntiva gli serve prima che il nodo vi passi. Le riorganizzazioni inferiori a circa dieci minuti non ne risentono. È una forma modificata dell'Exponential Subjective Scoring di Vitalik Buterin e lascia invariate le regole di consenso, quindi è classificato come ECBP e non ha richiesto alcun hard fork.

MESS è stato dimostrato su una rete di prova chiamata messnet e poi su Mordor. [[core-geth]] l'ha attivato sulla mainnet al blocco 11,380,000, raggiunto il 2020-10-11 ([[mess-on]]). Core-Geth è stato l'unico client a implementarlo. [[ecip-1110]] ha disattivato MESS al blocco 19,250,000, il fork [[spiral]], nel febbraio 2024, e lo stato di ECIP-1100 è passato a Replaced.
