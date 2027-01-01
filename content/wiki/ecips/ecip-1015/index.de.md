---
title: "Langfristige Änderungen der Gaskosten für IO-lastige Operationen gegen Transaktions-Spam-Angriffe"
summary: "Brachte nach den Spam-Angriffen von 2016 die Gas-Neubepreisung aus EIP-150 für IO-lastige Opcodes zu ETC. Am 2016-10-25 bei Block 2,500,000 mit der Gas-Reprice-Fork aktiviert."
translation: machine
---

Im Oktober 2016 wurden Ethereum und Ethereum Classic von Transaktions-Spam getroffen, der zu niedrig bepreiste Opcodes ausnutzte, um die Synchronisierung der Nodes und die Blockverarbeitung zu verlangsamen. Ethereum antwortete mit EIP-150 bei Block 2,463,000 in [[tangerine-whistle]]. ECIP-1015, von [[cody-burns]] verfasst und am 2016-10-25 angelegt, übernahm dieselben Gas-Änderungen für ETC im eigenen Prozess und zu einem eigenen Block.

Die Fork wurde am 2016-10-25 bei Block 2,500,000 aktiviert. Die [Ankündigung](https://ethereumclassic.org/blog/2016-10-17-gas-reprice-hard-fork) bat die Node-Betreiber, Classic geth oder Parity zu verwenden, weil geth 1.4.18 der Ethereum Foundation das Flag `--oppose-dao-fork` am ETH-Fork-Block nicht korrekt verarbeitete. Es war die erste Hard Fork von ETC nach der DAO-Spaltung. Siehe [[gas-reprice]].
