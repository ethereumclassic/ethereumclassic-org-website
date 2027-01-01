---
title: Die DoS-Angriffe von Shanghai erreichen ETC
summary: Ab dem 2016-09-22 bremsten Spam-Transaktionen mit zu billigen Opcodes wie EXTCODESIZE zuerst Ethereum, dann ETC aus, bis ETC in seiner ersten Hard Fork am 2016-10-25 deren Preise anpasste.
caption: Spam über billige Opcodes legt Nodes auf beiden Chains lahm.
translation: machine
---

Am 2016-09-22 teilte [[jeffrey-wilcke]] von der Ethereum Foundation den Minern mit: „Das Netzwerk wird angegriffen.“ Die Angriffstransaktionen riefen den Opcode EXTCODESIZE etwa 50.000-mal pro Block auf. Er kostete wenig Gas, zwang die Nodes aber, den State von der Festplatte zu lesen, sodass die Verarbeitung mancher Blöcke lange dauerte ([Ethereum Foundation](https://blog.ethereum.org/2016/09/22/ethereum-network-currently-undergoing-dos-attack)). [[christian-seberino]] schrieb, die Angriffe hätten um die Zeit der Entwicklerkonferenz in Shanghai begonnen und wochenlang angedauert, mit zu billigen Instruktionen wie EXTCODESIZE, EXTCODECOPY, BALANCE, SLOAD, CALL und SUICIDE, und ETC sei schließlich auf dieselbe Weise angegriffen worden ([ethereumclassic.org](https://ethereumclassic.org/blog/2016-10-13-denial-of-service)).

[[arvicco]] schrieb am 2016-10-17, in der vergangenen Woche seien beide Netzwerke „kaum benutzbar“ gemacht worden. Die Synchronisation wurde langsamer und blieb stehen, gültige Transaktionen warteten lange auf einen Block, und Full Nodes von Parity und Geth stürzten ab. Korrekturen an den Clients könnten „nur so viel ausrichten“, weshalb ETC eine Hard Fork brauche, um die Preise der Operationen anzupassen, während Ethereum für seine eigene, [[tangerine-whistle]], den Block 2,463,000 wählte ([ethereumclassic.org](https://ethereumclassic.org/blog/2016-10-17-gas-reprice-hard-fork)).

Die Fork von ETC, [[gas-reprice]], ging bei Block 2,500,000 live, geschürft am 2016-10-25 um 04:06 UTC ([Blockscout](https://etc.blockscout.com/block/2500000)). Der Projektblog meldete keinen Netsplit ([ethereumclassic.org](https://ethereumclassic.org/blog/2016-10-17-gas-reprice-hard-fork)).
