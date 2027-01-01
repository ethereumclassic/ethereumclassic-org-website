---
title: Multi-Geth Adds Ethereum Classic
summary: On 2018-04-02 the developers of multi-geth, a go-ethereum fork for several networks, announced alpha support for Ethereum Classic, and release v1.8.4 shipped it on 2018-04-08.
status: draft
kind: development
chain: etc
date: 2018-04-02
time: 09:59
caption: A multi-network go-ethereum fork adds alpha ETC support.
sources:
  - {url: https://www.reddit.com/r/EthereumClassic/comments/88y77k/multigeth_a_goethereum_client_with_support_of/, title: "multi-geth: A go-ethereum client with support of multiple Ethereum networks, including Ethereum Classic", date: 2018-04-02}
  - {url: https://github.com/multi-geth/multi-geth/releases/tag/v1.8.4, title: multi-geth v1.8.4, date: 2018-04-08}
  - {url: https://github.com/multi-geth/multi-geth, title: MultiGeth README}
  - {url: https://medium.com/etc-core/core-geth-a-distribution-of-go-ethereum-with-many-flavors-a80fc29ca17a, title: "Core-Geth, a Distribution of go-ethereum with Many Flavors", date: 2020-03-05}
seeAlso: [core-geth, wei-tang, godel-labs, etc-core, core-geth-launch, openethereum-drops-etc]
---

On 2018-04-02 the Reddit account ellaismer told r/EthereumClassic that its team, "developers behind another blockchain project", had built multi-geth. It was "a go-ethereum client forked from Ethereum Foundation's version, aimed to follow closely for upstream changes, and support multiple Ethereum networks." The post said "We have just added alpha support for Ethereum Classic network." ETC support was not in a release yet, so testers built it from source and ran it with a `--classic` flag ([Reddit](https://www.reddit.com/r/EthereumClassic/comments/88y77k/multigeth_a_goethereum_client_with_support_of/)).

Release v1.8.4 followed on 2018-04-08 and listed "Experimental Ethereum Classic network support" ([GitHub](https://github.com/multi-geth/multi-geth/releases/tag/v1.8.4)). The project's README names Code Shelter, [[godel-labs]] and [[wei-tang]] as its maintainers ([GitHub](https://github.com/multi-geth/multi-geth)).

On 2020-03-05 [[etc-core]] wrote that it had maintained Multi-Geth "for that past year" and was now maintaining [[core-geth]], "a client that is differentiating from Multi-Geth". It asked "Users using our releases of Multi-Geth please migrate to Core-Geth" ([ETC Core](https://medium.com/etc-core/core-geth-a-distribution-of-go-ethereum-with-many-flavors-a80fc29ca17a)). The Multi-Geth README now says its maintainers "made the hard decision to deprecate ETC support" ([GitHub](https://github.com/multi-geth/multi-geth)), see [[openethereum-drops-etc]].
