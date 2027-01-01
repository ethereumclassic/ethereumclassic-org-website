---
title: Shanghai DoS Attacks Reach ETC
summary: From 2016-09-22 spam transactions using underpriced opcodes such as EXTCODESIZE slowed Ethereum, then ETC, until ETC repriced them in its first hard fork on 2016-10-25.
status: draft
kind: incident
date: 2016-09-22
dateEnd: 2016-10-25
caption: Spam on cheap opcodes stalls nodes on both chains.
sources:
  - {url: https://blog.ethereum.org/2016/09/22/ethereum-network-currently-undergoing-dos-attack, title: The Ethereum network is currently undergoing a DoS attack, date: 2016-09-22}
  - {url: https://ethereumclassic.org/blog/2016-10-13-denial-of-service, title: "Ethereum / Classic Denial Of Service Attacks & The Estonian Cyberwar", date: 2016-10-13}
  - {url: https://ethereumclassic.org/blog/2016-10-17-gas-reprice-hard-fork, title: "Gas Reprice Hard Fork on ETC block 2,500,000 (October 25)", date: 2016-10-17}
  - {url: https://etc.blockscout.com/block/2500000, title: ETC block 2500000 on Blockscout}
seeAlso: [gas-reprice, tangerine-whistle, ecip-1015, christian-seberino, arvicco]
---

On 2016-09-22 [[jeffrey-wilcke]] of the Ethereum Foundation told miners "The network is under attack." The attack transactions called the EXTCODESIZE opcode about 50,000 times per block. It cost little gas but made nodes read state from disk, so some blocks took a long time to process ([Ethereum Foundation](https://blog.ethereum.org/2016/09/22/ethereum-network-currently-undergoing-dos-attack)). [[christian-seberino]] wrote that the attacks started around the developer conference in Shanghai and went on for weeks, using underpriced instructions such as EXTCODESIZE, EXTCODECOPY, BALANCE, SLOAD, CALL and SUICIDE, and that ETC was eventually attacked the same way ([ethereumclassic.org](https://ethereumclassic.org/blog/2016-10-13-denial-of-service)).

[[arvicco]] wrote on 2016-10-17 that in the past week both networks had been made "hardly usable". Sync slowed and halted, valid transactions waited a long time for a block, and Parity and Geth full nodes crashed. Client fixes could "do only so much", so ETC needed a hard fork to reprice the operations, while Ethereum chose block 2,463,000 for its own, [[tangerine-whistle]] ([ethereumclassic.org](https://ethereumclassic.org/blog/2016-10-17-gas-reprice-hard-fork)).

ETC's fork, [[gas-reprice]], went live at block 2,500,000, mined 2016-10-25 04:06 UTC ([Blockscout](https://etc.blockscout.com/block/2500000)). The project blog reported no netsplit ([ethereumclassic.org](https://ethereumclassic.org/blog/2016-10-17-gas-reprice-hard-fork)).
