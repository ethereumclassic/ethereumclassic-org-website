---
title: Miner FAQs
summary: Frequently Asked Questions for those looking to mine the Ethereum Classic Proof of Work blockchain.
status: draft
order: 4
sources:
  - {url: https://ethereum.org/roadmap/merge/, title: The Merge}
  - {url: https://ecips.ethereumclassic.org/ECIPs/ecip-1099, title: "ECIP-1099: Calibrate Epoch Duration"}
  - {url: https://minerstat.com/coin/etc, title: ETC mining on minerstat}
  - {url: https://ethereumclassic.com/mining/hardware, title: Ethereum Classic mining hardware}
  - {url: https://github.com/eth-classic/etchash, title: etchash repository}
  - {url: https://ecips.ethereumclassic.org/ECIPs/ecip-1017, title: "ECIP-1017: Monetary Policy and Final Modification to the Ethereum Classic Emission Schedule"}
  - {url: https://etc.blockscout.com/block/20000001, title: Block 20}
  - {url: https://bobsummerwill.com/2020/02/02/asic-resistance-is-a-myth/, title: ASIC resistance is a myth, date: 2020-02-02}
  - {url: https://ecips.ethereumclassic.org/ECIPs/ecip-1098, title: "ECIP 1098: Proto Treasury System"}
  - {url: https://etccooperative.org/posts/2021-09-20-withdraws-support-for-ecip-1098, title: ETC Cooperative withdraws support for ECIP-1098, date: 2021-09-20}
  - {url: https://ecips.ethereumclassic.org/ECIPs/ecip-1049, title: "ECIP 1049: Change the ETC Proof of Work Algorithm to Keccak256"}
redirectFrom: [/faqs/miners]
relations:
  partOf: [faqs]
---

> Can't find an answer to your question here? Try asking in the ETC community [discord](/channels/) server. Specifically, you may find the ETC Discord's `#trading` channel of interest.

Are you a miner or interested in learning how to mine ETC? This page is for you.

## What hardware do I need to mine ETC? {#what-hardware-do-i-need-to-mine-etc}

The two main hardware categories that can be used to mine Ethereum Classic are GPUs and ASICs, and within each category there are many options. You can find a short guide about how to decide what to use in the [mining hardware](/mining-hardware-guide/) section.

## What software can I use to mine ETC? {#what-software-can-i-use-to-mine-etc}

Depending on your operating system, there are a number of options available. Check out the [mining software](/mining-software/) to find the right tools for you. You can also find video tutorials online by searching "How to mine Ethereum Classic".

## I was previously mining ETH. What do I need to do to switch to ETC? {#switching-from-mining-eth}

Ethereum stopped proof-of-work mining at the Merge on 2022-09-15. ETC uses Etchash, a version of Ethash with a doubled epoch length (ECIP-1099, active from block 11,700,000), so the same GPUs and ASICs work and switching means pointing your miner at a pool that supports ETC.

## What is a mining pool? {#what-is-a-mining-pool}

As Ethereum Classic enjoys a large hashrate, it is very unlikely that a small solo miner will be lucky enough to mine a block on their own. For this reason, unless you have a large mining operation, solo miners usually join a mining pool to receive smaller, more regular rewards, proportional to the hashrate they contribute.

## Which mining pools support ETC? {#which-mining-pools-support-etc}

You can find a list of pools that support Ethereum Classic in the [mining pools](/mining-pools/) section, and metrics on the size of these pools in the [network monitors](/network-monitors/) section.

## Which mining pool is best? {#which-mining-pool-is-best}

Look for a pool with low fees and one that's large enough to find blocks fairly regularly. You shouldn't necessarily want to join the largest pool, as balancing hashrate out between different pools helps keep Ethereum Classic decentralized.

## Is it profitable to mine ETC? {#is-it-profitable-to-mine-etc}

Most of ETC's hashrate now comes from Etchash ASICs, which mine far more efficiently than GPUs. Whether mining pays depends on your hardware's efficiency and scale, and above all on what you pay for electricity.

Some users may decide to mine at a loss, as it enables them to acquire "fresh" ETC for transactions that do not have any provenance.

::see-also{ids="is-etchash-asic-resistant ecip-1099"}

## What is Ethereum Classic's mining algorithm? {#which-mining-algorithm}

Ethereum Classic uses the [Etchash](https://github.com/eth-classic/etchash) mining algorithm, a version of Ethereum's Ethash that doubles the epoch length so the DAG grows half as fast ([ECIP-1099](https://ecips.ethereumclassic.org/ECIPs/ecip-1099), active since the Thanos upgrade at block 11,700,000 on 2020-11-28). Hardware that was used to mine pre-merge ETH can also mine ETC.

## What is the Ethereum Classic block reward? {#what-is-the-block-reward}

The main source of miner revenue is the fixed base reward set by ECIP-1017. Every 5 million blocks the reward drops by 20%, in a similar way to Bitcoin's halving, and since block 25,000,001 on 2026-07-22 it has been 1.6384 ETC per block.

There are also 3 additional sources of revenue that miners should take into consideration when calculating profitability, which largely depend on network usage:

- Transaction Fees
- Uncle Rate
- MEV (Miner Extractable Value)

## Is Ethereum Classic's mining algorithm ASIC resistant? {#is-etchash-asic-resistant}

Ethash was originally designed to be memory-difficult, with the goal of making the use of ASICs (such as those designed for Bitcoin's SHA256 algorithm) non viable.

With time, it was realized that [there is no such thing as ASIC resistance](https://bobsummerwill.com/2020/02/02/asic-resistance-is-a-myth/). Eventually all mining algorithms, if profitable, will create an incentive for chip designers to come up with optimizations for that specific algorithm, which happened for Ethash (and was inherited by Etchash).

Etchash ASICs are now sold by several makers. [[bitmain|Bitmain]]'s Antminer E9 series went on sale in July 2022, and [[jasminer|Jasminer]] makes the X4 and X16 series. They use less power than a GPU for the same hashrate.

::see-also{ids="ecip-1099 is-it-profitable-to-mine-etc"}

## What percentage of ETC's block reward goes to miners? {#how-much-reward-goes-to-miners}

100%. Unlike many other projects, which have a % of block rewards going to a centralized treasury system, ETC remains fully neutral in this regard. In 2021 a [treasury proposal](https://etccooperative.org/posts/2021-09-20-withdraws-support-for-ecip-1098) like this was rejected by the ETC community.

::see-also{ids="ecip-1098 ecip-1017"}

## Is Ethereum Classic switching its mining algorithm to SHA3? {#is-etc-switching-to-sha3}

No. ECIP-1049, the 2019 proposal to switch ETC's mining algorithm to Keccak-256 (SHA3), has been withdrawn.

Before Ethereum switched to Proof of Stake, there was ongoing debate about ETC switching to SHA3, partly to defend from "The Flood" of latent hashrate that could be used to 51% attack the chain post-merge. 

Since The Merge, far from being attacked, ETC has instead become the "apex predator" of the Ethash family of mining algorithms, making it far more difficult to 51% attack. Switching to a completely new SHA3 algorithm would sacrifice this secure position and is no longer actively being debated.

::see-also{ids="ecip-1049"}

## Will ETC switch to Proof of Stake in the future? {#will-etc-switch-to-proof-of-stake}

While any change to Ethereum Classic is technically *possible*, a switch to Proof of Stake is practically untenable, as a consensus has formed around Proof of Work's superiority in terms of censorship resistance. Any proposal to introduce Proof of Stake on Ethereum Classic would at first be ridiculed, and if forced into the client code, would cause a chain split resulting in two chains. Whatever happens, there will be a version of Ethereum Classic that remained on Proof of Work, making attempts to implement PoS largely fruitless.

You can read more in the [Proof of Work](/why-proof-of-work/) section.

## What is an Uncle? {#what-is-an-uncle}

Several miners compete to submit blocks to the blockchain. Inevitably some miners will lose the competition. The blockchain references the losing blocks to make the blockchain more secure. These losing blocks that contribute to the security of the blockchain are referred to as _uncles_. The term comes from the fact that blocks have preceding _parent_ blocks. The losing blocks are not parents but are still related to the parents. Hence they are like uncles.

- [All About Ethereum - Uncles](https://youtu.be/iIhxtuIhT_g)
