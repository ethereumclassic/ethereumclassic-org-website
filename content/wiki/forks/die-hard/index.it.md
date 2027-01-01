---
summary: L'aggiornamento di ETC del 2017-01-13 al blocco 3,000,000. Ha congelato la difficulty bomb, ha cambiato il costo di EXP e ha aggiunto la protezione dal replay di EIP-155 con il chain ID 61.
caption: Mette in pausa la bomba e aggiunge il chain ID 61.
translation: machine
---

Die Hard si è attivato al blocco 3,000,000 il 2017-01-13 e ha riunito tre modifiche.

La prima è [[ecip-1010]] di Igor Artamonov, che ha messo in pausa la difficulty bomb. Dal blocco 3,000,000 al 5,000,000 l'esponente della bomba è rimasto fisso a 28, e dal 5,000,000 avrebbe ripreso a crescere con 20 passi (2,000,000 di blocchi) di ritardo sul calendario originale. L'obiettivo era guadagnare tempo per le decisioni successive sulla politica monetaria e sul consenso. La bomba è stata rimossa per sempre con [[defuse-difficulty-bomb]].

La seconda è EIP-155, che inserisce un chain ID nelle transazioni firmate perché non si possano riprodurre su un'altra catena. Ethereum Classic usa il chain ID 61. La terza è EIP-160, che ha alzato il costo in gas dell'opcode `EXP`.

L'annuncio: [ETC Weekly Newsletter : Die Hard Fork Update Successful!](/blog/2017-01-17-die-hard-fork-upgrade/).
