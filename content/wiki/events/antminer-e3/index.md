---
title: Bitmain Announces the Antminer E3
summary: On 2018-04-03 Bitmain put the Antminer E3 on sale, an $800 Ethash ASIC rated at 180 MH/s and 800 W.
aliases: [Antminer E3]
status: draft
kind: development
date: 2018-04-03
caption: The first Ethash ASIC goes on sale.
sources:
  - {url: https://cointelegraph.com/news/bitmain-releases-ethash-asic-miners, title: Bitmain Releases Ethash ASIC Miners, date: 2018-04-04}
  - {url: "https://www.tomshardware.com/news/bitmain-antminer-e3-ethereum-miner,36817.html", title: "Bitmain Announces Ethereum ASIC Miner, Shipping Mid-July", date: 2018-04-03}
  - {url: https://ecips.ethereumclassic.org/ECIPs/ecip-1043, title: "ECIP-1043: Fixed DAG Limit Restriction"}
  - {url: https://ecips.ethereumclassic.org/ECIPs/ecip-1049, title: "ECIP-1049: Change the ETC Proof of Work Algorithm to Keccak256"}
seeAlso: [bitmain, ecip-1043, ecip-1049, e3-dag-limit, ecip-1049-withdrawn]
---

[[bitmain]] tweeted on 2018-04-03, "We are pleased to announce the Antminer E3, world's most powerful and efficient EtHash ASIC miner." Units cost $800, one per user, were not sold in China, and the first batch was paid for in Bitcoin Cash or US dollars. The launch confirmed rumours of an Ethash ASIC, and some in the Ethereum community had already raised a hard fork to make such machines useless ([Cointelegraph](https://cointelegraph.com/news/bitmain-releases-ethash-asic-miners)). Bitmain rated the E3 at 180 MH/s for 800 W and planned to ship the first batch between 2018-07-16 and 2018-07-31. The first batch had sold out by the time Tom's Hardware reported it that day ([Tom's Hardware](https://www.tomshardware.com/news/bitmain-antminer-e3-ethereum-miner,36817.html)).

On ETC, [[ecip-1043]], created on 2018-04-16 by [[cody-burns]] and Wolf Spraul, proposed freezing the DAG size, citing "ASICs being developed that are capable of matching current GPU miners while being more energy efficient" ([ECIP-1043](https://ecips.ethereumclassic.org/ECIPs/ecip-1043)). [[ecip-1049]], created on 2019-01-08 by [[bob-summerwill]] and [[antsankov]], proposed moving to Keccak-256 and said the design Ethash grew from had been "provably unsuccessful" at ASIC resistance ([ECIP-1049](https://ecips.ethereumclassic.org/ECIPs/ecip-1049)). See [[e3-dag-limit]] and [[ecip-1049-withdrawn]].
