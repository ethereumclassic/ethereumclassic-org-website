---
title: Generalized Version Bits Voting for Consensus Soft and Hard Forks
summary: A draft that would activate ETC forks by miner signalling in block extraData, modelled on Bitcoin's BIP-9 and BIP-135, instead of a fixed fork block.
aliases: [ECIP-1022]
status: stub
number: 1022
ecipStatus: Draft
ecipType: Meta
created: 2017-06-28
url: https://ecips.ethereumclassic.org/ECIPs/ecip-1022
sources:
  - {url: https://ecips.ethereumclassic.org/ECIPs/ecip-1022, title: ECIP-1022 Generalized Version Bits Voting for Consensus Soft and Hard Forks}
  - {url: https://github.com/ethereumclassic/ECIPs/issues/190, title: ECIP-1022 discussion}
  - {url: https://github.com/bitcoin/bips/blob/master/bip-0009.mediawiki, title: BIP-9}
  - {url: https://github.com/bitcoin/bips/blob/master/bip-0135.mediawiki, title: BIP-135}
seeAlso: [wei-tang, dao-fork]
---

[[wei-tang]] wrote ECIP-1022 on 2017-06-28. Each mined block would carry an RLP list in its 32-byte extraData field with a version, signalling bits and a client identity. A fork would lock in and activate only once enough blocks signalled support, instead of at a block number hard-coded in clients. The motivation cites the off-chain CarbonVote poll used before the [[dao-fork]] as a vote nobody could enforce. ETC has kept scheduling forks by block number, and the ECIP remains a Draft.
