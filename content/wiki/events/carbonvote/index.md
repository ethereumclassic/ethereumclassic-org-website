---
title: Carbonvote Sets the Hard Fork Default
summary: A Carbonvote coin vote tallied at block 1,894,000 on 2016-07-16 counted about 3.96 million ETH for the DAO hard fork and 0.58 million against, and Geth made the fork its default.
aliases: [Carbonvote]
status: draft
kind: governance
date: 2016-07-15
dateEnd: 2016-07-16
caption: A coin vote turns the DAO fork on by default.
sources:
  - {url: https://blog.ethereum.org/2016/07/15/to-fork-or-not-to-fork/, title: To Fork or Not to Fork, date: 2016-07-15}
  - {url: http://www.carbonvote.com/, title: "Carbonvote: TheDAO Hard Fork", date: 2016-07-16}
  - {url: https://etc.blockscout.com/block/1894000, title: Block 1894000 on Blockscout, date: 2016-07-16}
  - {url: https://github.com/ethereum/go-ethereum/releases/tag/v1.4.10, title: Return of the ETH (1.4.10), date: 2016-07-16}
  - {url: https://github.com/openethereum/parity-ethereum/releases/tag/v1.2.2, title: Parity 1.2.2, date: 2016-07-16}
  - {url: https://blog.slock.it/hard-fork-specification-24b889e70703, title: Hard Fork Specification, date: 2016-07-14}
  - {url: https://ethereumclassic.org/blog/2016-07-15-start-ethereum-classic-project/, title: "Let's keep the original censorship-resistant Ethereum going!", date: 2016-07-15}
  - {url: https://en.wikipedia.org/wiki/Ethereum_Classic, title: Ethereum Classic (Wikipedia)}
seeAlso: [dao-fork, dao-hack, etc-project-launch, ethereum-foundation, jeffrey-wilcke]
---

On 2016-07-15 [[jeffrey-wilcke]] wrote on the [[ethereum-foundation]] blog that "the community tool carbonvote will be used to set the default fork option for Geth", with votes tallied at block 1894000 ([Ethereum Foundation](https://blog.ethereum.org/2016/07/15/to-fork-or-not-to-fork/)). The fork would follow Christoph Jentzsch's specification of 2016-07-14, which moves the ether of The DAO and its child DAOs into a withdraw contract at block 1920000 ([Slock.it](https://blog.slock.it/hard-fork-specification-24b889e70703)). Holders voted by sending a 0-ETH transaction to a YES or NO address, and all the ether at the sending address counted ([Carbonvote](http://www.carbonvote.com/)).

Block 1894000 was mined at 06:20 UTC on 2016-07-16 ([Blockscout](https://etc.blockscout.com/block/1894000)). Carbonvote showed 3,964,371 ETH for YES and 577,899 ETH for NO ([Carbonvote](http://www.carbonvote.com/)). Wikipedia puts turnout at 5.5% of the 82,054,716 ETH supply, with 87% in favour and a quarter of the yes vote from a single address ([Wikipedia](https://en.wikipedia.org/wiki/Ethereum_Classic)). Geth 1.4.10, released at 16:31 UTC that day, would "default to supporting the fork per the majority vote" when no choice had been set ([GitHub](https://github.com/ethereum/go-ethereum/releases/tag/v1.4.10)). Parity 1.2.2 followed at 17:03 UTC with the hard fork "enabled by default" ([GitHub](https://github.com/openethereum/parity-ethereum/releases/tag/v1.2.2)).

The founding post of the ETC project called it a "diligently hidden, pro-fork" vote and read the result as 19% of holders opposing ([ethereumclassic.org](https://ethereumclassic.org/blog/2016-07-15-start-ethereum-classic-project/)). The fork ran four days later as the [[dao-fork]].
