---
title: "Explosion der Difficulty Bomb verzögern"
summary: "Pausierte die Difficulty Bomb zwischen den Blöcken 3,000,000 und 5,000,000. Mit der Die-Hard-Fork am 2017-01-13 aktiviert und später durch die vollständige Entfernung ersetzt."
translation: machine
---

Von [[igor-artamonov]] verfasst und am 2016-09-13 angelegt, fror ECIP-1010 den exponentiellen Term der Schwierigkeitsformel bis Block 5,000,000 auf dem Wert bei Block 3,000,000 (2^28) ein. Danach sollte die Bombe weiter anwachsen, um 20 Schritte zu je 100,000 Blöcken zurückversetzt. Erklärtes Ziel war es, den Entwicklern etwa ein Jahr Zeit zu geben, um Geldpolitik, Replay-Schutz und andere Änderungen zu klären, bevor die Bombe als letzter Schritt entfernt wird.

Die Änderung ging mit der [[die-hard]]-Fork bei Block 3,000,000 am 2017-01-13 in Kraft, zusammen mit dem Replay-Schutz aus EIP-155 und der Neubepreisung von EXP aus EIP-160. Endgültig entfernt wurde die Bombe bei Block 5,900,000 durch [[ecip-1041]] in der Fork [[defuse-difficulty-bomb]].
