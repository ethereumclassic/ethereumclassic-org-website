---
summary: De eerste eigen hard fork van ETC, bij blok 2,500,000 op 2016-10-25. Ze nam de herprijzing van gas uit EIP-150 over om de spamaanvallen van 2016 op IO-zware opcodes te stoppen.
caption: IO-opcodes kosten meer na de spam van 2016.
translation: machine
---

In oktober 2016 werden zowel Ethereum als Ethereum Classic getroffen door transactiespam die opcodes gebruikte die ver onder hun kosten voor nodes geprijsd waren. Synchroniseren werd trager, en geldige transacties wachtten lang op een blok. Ethereum loste dit op in Tangerine Whistle bij blok 2,463,000. Ethereum Classic nam dezelfde gaswijzigingen uit EIP-150 over als [[ecip-1015]], geschreven door Cody W Burns, en activeerde ze op 2016-10-25 bij zijn eigen blok 2,500,000.

EIP-150 verhoogde de gaskosten van `EXTCODESIZE`, `EXTCODECOPY`, `BALANCE`, `SLOAD`, `CALL` en `SELFDESTRUCT`, en beperkte het gas dat een call kan doorgeven tot 63/64 van wat er over is. De ECIP besloeg ook het coördinatiewerk, zodat releases van Classic Geth en Parity bij pools, exchanges en wallets terechtkwamen.

De fork verliep zonder splitsing van het netwerk. Het was de eerste protocolupgrade op Ethereum Classic na de [[dao-fork]].

De aankondiging: [Gas Reprice Hard Fork on ETC block 2,500,000 (October 25)](/blog/2016-10-17-gas-reprice-hard-fork/).
