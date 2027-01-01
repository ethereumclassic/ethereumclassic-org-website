---
title: Resistenza agli attacchi del 51% basata su checkpoint
summary: La proposta di IOHK del 2020, ritirata, per una federazione di nodi che firma checkpoint, così che una maggioranza di hashrate non possa annullare la storia di ETC precedente.
translation: machine
---

Ricercatori e ingegneri di IOHK hanno presentato ECIP-1097 il 2020-08-26, citando i due attacchi di agosto 2020. Un insieme di nodi di checkpoint basati su Ouroboros BFT firmerebbe un blocco una volta che una catena ha esteso di `k` blocchi l'ultimo checkpoint. I client accetterebbero solo le catene che contengono l'ultimo checkpoint e applicherebbero la regola della catena più lunga a partire da quello.

Il testo descriveva la federazione come temporanea, da spegnere quando l'hashrate avesse reso non redditizi gli attacchi. IOHK ha pubblicato specifiche dettagliate e un'implementazione di riferimento su GitHub. Nella call degli sviluppatori core del 2020-09-25 si è osservato che lo schema richiede un fork e la scelta di membri fidati del comitato. È stato ritirato, ed ETC ha adottato invece [[ecip-1100]] (MESS).
