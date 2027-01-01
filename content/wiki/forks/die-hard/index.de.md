---
title: Die Hard
summary: Das ETC-Upgrade vom 2017-01-13 bei Block 3,000,000. Es fror die Difficulty Bomb ein, bepreiste EXP neu und ergänzte den Replay-Schutz aus EIP-155 mit der Chain-ID 61.
caption: Pausiert die Bombe und führt die Chain-ID 61 ein.
translation: machine
---

Die Hard wurde am 2017-01-13 bei Block 3,000,000 aktiviert und bündelte drei Änderungen.

Die erste ist [[ecip-1010]] von Igor Artamonov, die die Difficulty Bomb pausierte. Von Block 3,000,000 bis 5,000,000 blieb der Exponent der Bombe bei 28 fixiert, und ab 5,000,000 sollte sie wieder wachsen, 20 Schritte (2,000,000 Blöcke) hinter ihrem ursprünglichen Zeitplan. Ziel war es, Zeit für spätere Entscheidungen über Geldpolitik und Konsens zu gewinnen. Endgültig entfernt wurde die Bombe in [[defuse-difficulty-bomb]].

Die zweite ist EIP-155, das eine Chain-ID in signierte Transaktionen schreibt, sodass sie nicht auf einer anderen Chain erneut ausgeführt werden können. Ethereum Classic verwendet die Chain-ID 61. Die dritte ist EIP-160, das die Gaskosten des Opcodes `EXP` erhöhte.

Die Ankündigung ist [ETC Weekly Newsletter : Die Hard Fork Update Successful!](/blog/2017-01-17-die-hard-fork-upgrade/).
