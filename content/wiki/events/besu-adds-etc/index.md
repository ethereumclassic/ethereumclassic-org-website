---
title: Hyperledger Besu Adds ETC
summary: Between 2019-11-08 and 2019-11-15 Hyperledger Besu merged four ChainSafe pull requests for Ethereum Classic, released in Besu 1.3.5 on 2019-11-20.
status: draft
kind: development
chain: etc
date: 2019-11-08
dateEnd: 2019-11-20
caption: The Java client merges ETC support from ChainSafe.
sources:
  - {url: https://github.com/besu-eth/besu/pull/176, title: "ETC Configuration, classic fork peer validator", date: 2019-11-08}
  - {url: https://github.com/besu-eth/besu/pull/177, title: ETC DieHard fork support, date: 2019-11-12}
  - {url: https://github.com/besu-eth/besu/pull/178, title: ETC Gotham Fork, date: 2019-11-13}
  - {url: https://github.com/besu-eth/besu/pull/179, title: ETC Atlantis fork, date: 2019-11-15}
  - {url: https://github.com/besu-eth/besu/releases/tag/1.3.5, title: "1.3.5", date: 2019-11-20}
  - {url: https://medium.com/@bobsummerwill/etc-support-in-hyperledger-besu-d70551830a24, title: ETC support in Hyperledger Besu, date: 2019-09-10}
  - {url: https://ethereumclassic.org/blog/2023-01-10-hyperledger-besu-explained, title: Hyperledger Besu Explained, date: 2023-01-10}
seeAlso: [chainsafe, etc-cooperative, besu-etc-plugin, besu-drops-etc]
---

On 2019-09-10 [[bob-summerwill]] announced that the [[etc-cooperative]] was "funding ChainSafe to implement Ethereum Classic support for the Hyperledger Besu codebase" ([Bob Summerwill](https://medium.com/@bobsummerwill/etc-support-in-hyperledger-besu-d70551830a24)). The code came from Edward Mack on branches of [[chainsafe]]. PR 176, merged on 2019-11-08, added "Reading config for classic network and kotti test network" and a peer validator for the DAO fork block ([PR 176](https://github.com/besu-eth/besu/pull/176)). The ETC forks followed. [[die-hard|DieHard]] (ECIP-1010 and ECIP-1015) was merged on 2019-11-12 ([PR 177](https://github.com/besu-eth/besu/pull/177)), [[gotham]] with the ECIP-1017 monetary policy on 2019-11-13 ([PR 178](https://github.com/besu-eth/besu/pull/178)) and [[atlantis]] on 2019-11-15 ([PR 179](https://github.com/besu-eth/besu/pull/179)).

Besu 1.3.5, published 2019-11-20, listed all four with "thanks to edwardmack" ([release](https://github.com/besu-eth/besu/releases/tag/1.3.5)). [[donald-mcintyre]] later wrote that "The ETC Cooperative financed the integration of ETC support into the master Hyperledger Besu software, therefore it is not a downstream version of the master as Core Geth is" ([ethereumclassic.org](https://ethereumclassic.org/blog/2023-01-10-hyperledger-besu-explained)).
