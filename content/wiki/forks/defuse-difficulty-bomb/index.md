---
title: Defuse Difficulty Bomb
summary: The 2018-05-29 ETC upgrade at block 5,900,000 that removed the difficulty bomb from Ethereum Classic for good, as specified in ECIP-1041.
status: draft
chain: etc
block: 5900000
date: 2018-05-29
ecips: [ecip-1041]
symbol: lucide/scissors
caption: Removes the difficulty bomb for good.
sources:
  - https://ecips.ethereumclassic.org/ECIPs/ecip-1041
  - {url: https://etc.blockscout.com/block/5900000, title: "ETC block 5,900,000, mined 2018-05-29 18:20 UTC", date: 2018-05-29}
seeAlso: [die-hard, ice-age]
---

The difficulty bomb was an exponential term in the mining difficulty, added to Ethereum to push it towards proof of stake. Ethereum Classic paused it in [[die-hard]], but it was due to start growing again after block 5,000,000. [[ecip-1041]] by Igor Artamonov argued that with no plan to leave proof of work, the bomb had to go before it made mining unprofitable around block 6,500,000.

From block 5,900,000, activated on 2018-05-29, the bomb term is zero. Difficulty comes only from the parent block's difficulty and the timestamp adjustment. The block was picked as the midpoint between the earliest safe block (5,700,000) and the latest (6,100,000), when the bomb added about 137 GH of difficulty.

The announcement: [Defuse Difficulty Bomb Hard Fork Upgrade](/blog/2018-05-29-defuse-difficulty-bomb-hard-fork-upgrade/).
