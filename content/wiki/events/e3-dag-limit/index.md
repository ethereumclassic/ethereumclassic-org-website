---
title: Antminer E3s Drop Off ETC as the DAG Grows
summary: From 2020-02-21, when ETC reached Ethash epoch 328 with a DAG of about 3.56 GB, Bitmain's 4 GB Antminer E3 fell from about 180 MH/s to 30 MH/s on ETC until new firmware on 2020-03-17.
status: draft
kind: incident
chain: etc
date: 2020-02-21
time: 22:41
dateEnd: 2020-03-17
block: 9840000
caption: The DAG outgrows the Antminer E3's 4 GB of memory.
sources:
  - {url: https://2miners.com/blog/antminer-e3-stops-mining-ethereum-classic-just-over-a-month-remaining-for-ethereum/, title: "Antminer E3 Stops Mining Ethereum Classic, Just Over a Month Remaining for Ethereum", date: 2020-02-24}
  - {url: https://coingeek.com/memory-limitations-prompt-bitmain-antminer-e3-to-halt-etc-support/, title: Memory limitations prompt Bitmain Antminer E3 to halt ETC support, date: 2020-03-08}
  - {url: https://etc.blockscout.com/block/9840000, title: ETC block 9840000 on Blockscout}
  - {url: https://cointelegraph.com/news/bitmains-antminer-e3-to-continue-mining-ether-with-new-update, title: "Bitmain’s Antminer E3 to Continue Mining Ether With New Update", date: 2020-03-30}
  - {url: https://ecips.ethereumclassic.org/ECIPs/ecip-1099, title: "ECIP-1099: Calibrate Epoch Duration"}
seeAlso: [antminer-e3, bitmain, 2miners, ecip-1099, thanos]
---

[[2miners]] began receiving reports of slow [[antminer-e3|Antminer E3]] rigs on its ETC pool on Friday 2020-02-21. The machines are rated at 180 MH/s, but users saw 30 MH/s, and "all Ethereum Classic (ETC) pools in the World reported the same hashrate drop" while ETH mining was unaffected. ETC was at epoch 328 and ETH at 318. Bitmain support replied that the "E3 miner is a 4G video card" and its "DDR capacity is up to the upper limit" ([2Miners](https://2miners.com/blog/antminer-e3-stops-mining-ethereum-classic-just-over-a-month-remaining-for-ethereum/)). With 30,000 blocks to an epoch, epoch 328 opened at block 9,840,000, mined 2020-02-21 22:41 UTC ([Blockscout](https://etc.blockscout.com/block/9840000)). CoinGeek put the ETC DAG at an estimated 3.56 GB, against 3.48 GB on Ethereum ([CoinGeek](https://coingeek.com/memory-limitations-prompt-bitmain-antminer-e3-to-halt-etc-support/)).

[[bitmain]] released new firmware on 2020-03-17, and 2Miners tested it and found the E3 could mine ETC again ([2Miners](https://2miners.com/blog/antminer-e3-stops-mining-ethereum-classic-just-over-a-month-remaining-for-ethereum/)). Cointelegraph reported that a Bitmain blog post of 2020-03-30 said the firmware expanded the use of DDR memory and gave the E3 a final approximate block height of 11,400,000, keeping it on Ether until about October 2020 ([Cointelegraph](https://cointelegraph.com/news/bitmains-antminer-e3-to-continue-mining-ether-with-new-update)).

In September 2020 [[ecip-1099]] proposed doubling the epoch length from 30,000 to 60,000 blocks because "4GB GPUs are getting obsoleted". It set mainnet activation at block 11,700,000 ([ECIP-1099](https://ecips.ethereumclassic.org/ECIPs/ecip-1099)), the [[thanos]] upgrade.
