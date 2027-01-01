---
title: "Widerstand gegen 51-%-Angriffe durch Checkpointing"
summary: "Der zurückgezogene Vorschlag von IOHK aus dem Jahr 2020 für einen Verbund von Nodes, der Checkpoints signiert, damit eine Hashrate-Mehrheit die ETC-Historie davor nicht rückgängig machen kann."
translation: machine
---

Forscher und Ingenieure von IOHK reichten ECIP-1097 am 2020-08-26 ein und verwiesen auf die beiden Angriffe vom August 2020. Eine Gruppe von Checkpointing-Nodes mit Ouroboros BFT würde einen Block signieren, sobald eine Chain den letzten Checkpoint um `k` Blöcke verlängert hat. Clients würden nur Chains akzeptieren, die den neuesten Checkpoint enthalten, und danach die Regel der längsten Chain anwenden.

Der Text beschrieb den Verbund als vorübergehend, abzuschalten, sobald die Hashrate Angriffe unrentabel macht. IOHK veröffentlichte ausführliche Spezifikationen und eine Referenzimplementierung auf GitHub. Beim Core Devs Call am 2020-09-25 wurde angemerkt, dass das Verfahren eine Fork und die Auswahl vertrauenswürdiger Komiteemitglieder erfordert. Der Vorschlag wurde zurückgezogen, und ETC übernahm stattdessen [[ecip-1100]] (MESS).
