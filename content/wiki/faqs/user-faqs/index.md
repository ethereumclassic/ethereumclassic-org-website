---
title: User FAQs
summary: Frequently Asked Questions for those looking for help in the day to day use of Ethereum Classic.
status: draft
order: 1
sources:
  - {url: https://chainlist.org/chain/61, title: Ethereum Classic on ChainList}
  - {url: https://github.com/MetaMask/metamask-extension/issues/16272, title: "MetaMask issue 16272, Can't see or manipulate ETC funds when using MetaMask to access the Ledger hardware wallet", date: 2022-10-25}
  - {url: https://etc.blockscout.com/, title: Blockscout Ethereum Classic explorer}
  - {url: https://support.metamask.io/configure/transactions/how-to-customize-a-transaction-nonce/, title: "MetaMask Help Center, How to customize a transaction nonce"}
  - {url: https://cryptoslate.com/coinbase-delays-ethereum-classic-transactions-after-two-51-attacks/, title: Coinbase delays Ethereum Classic transactions after two 51% attacks, date: 2020-08-08}
  - {url: https://coingeek.com/ethereum-classic-experiences-third-51-attack-in-august/, title: Ethereum Classic experiences third 51% attack in August}
  - {url: https://ecips.ethereumclassic.org/ECIPs/ecip-1100, title: "ECBP 1100: MESS"}
  - {url: https://ecips.ethereumclassic.org/ECIPs/ecip-1110, title: "ECBP 1110: Deactivate MESS"}
  - {url: https://ecips.ethereumclassic.org/ECIPs/ecip-1017, title: "ECIP-1017: Monetary Policy and Final Modification to the Ethereum Classic Emission Schedule"}
  - {url: https://ethereum.org/developers/docs/gas/, title: Gas and Fees}
redirectFrom: [/faqs/users]
relations:
  partOf: [faqs]
---

> Can't find an answer to your question here? Try asking in the ETC community [discord](/channels/) server.

If you'd like to send and receive ETC, use one of the applications deployed to Ethereum Classic, or are worried about how to use it safely, this page is for you.

## Can I use Ethereum Classic (ETC) in the same way as Ethereum (ETH)? {#can-i-use-etc-like-eth}

Yes, Ethereum Classic operates to the end user in pretty much exactly the same way as Ethereum. You'll just need to make sure the wallet, application, exchange or other service you are using supports Classic.

Ethereum Classic, being technologically very similar to Ethereum, shares a body of work in user guides, tutorials and walkthroughs that apply to both chains, which is why the [community guides on Ethereum.org](https://ethereum.org/en/learn/) are highly recommended reading.

You can also use MetaMask with Ethereum Classic.

## How do I use ETC with MetaMask? {#how-do-i-use-etc-with-metamask}

You can add Ethereum Classic to MetaMask from the [ChainList.org](https://chainlist.org/chain/61) website. If you want to manually configure MetaMask to use a custom Ethereum Classic RPC node, you can check out the [MetaMask](/using-metamask-with-etc/) guide.

## Why can't I see my ETC when using a hardware wallet with MetaMask? {#hardware-wallet-etc-missing-in-metamask}

A [known issue](https://github.com/MetaMask/metamask-extension/issues/16272) with MetaMask, open since 2022-10-25, is that it will not recognize ETC created with Ledger Live (and some other hardware wallets). You can work around this by sending ETC from Ledger Live to the MetaMask wallet you set up using the same device.

## I accidentally sent ETC to my ETH address, how can I recover it? {#recover-etc-sent-to-an-eth-address}

Step 1: Don't Worry. As long as you sent it to an account that you control or generated, you are likely able to recover your funds.

Depending on the software or exchange you are using, there are various different methods of recovery, so they cannot all be listed here. Search online for "[service name] recover lost ETC". You may have to contact a support agent of the service you are using.

For example, [Ledger Wallet](https://support.ledger.com/hc/en-us/articles/360019363320-Eth-recovery-).

## Why is my transaction failing with MetaMask? {#why-is-my-metamask-transaction-failing}

To prevent transactions from being created multiple times, every Ethereum Classic transaction includes a number called a nonce that increments each time you send a transaction.

Sometimes, especially if you send a transaction with a low gas fee, your transaction can get stuck in the mempool. MetaMask can then set the wrong nonce for the transactions that follow.

You can force MetaMask to use the correct nonce by checking the nonce of your last successful transaction on [Blockscout](https://etc.blockscout.com/), increasing it by 1, and [setting the nonce manually in MetaMask](https://support.metamask.io/configure/transactions/how-to-customize-a-transaction-nonce/). The custom nonce field is off by default, and the MetaMask page shows how to turn it on.

## How can I view my Ethereum Classic transactions? {#how-to-view-my-transactions}

The most popular and fully-featured Ethereum Classic explorer is [Blockscout](https://etc.blockscout.com/), but there are also several alternatives available in the [block explorers](/explorers/) section.

::see-also{ids="blockscout"}

## How can I get ETC? {#how-can-i-get-etc}

Ethereum Classic is listed on pretty much every major cryptocurrency [exchange](/exchanges/), where you can purchase ETC with fiat currency or trade other cryptocurrencies for it.

If you have a reasonably modern graphics card, you can also [mine](/mining/) it for yourself.

## Which wallet do you recommend I use with Ethereum Classic? {#which-wallet-to-use}

There are many different types of wallet available depending on your use case. Check out the [wallets](/wallets/) section for more information.

## What apps are running on the Ethereum Classic network? {#what-apps-run-on-etc}

Everything from centralized exchanges, DEXs, DeFi, NFTs, cross-chain bridges, and more. Check out the [services](/services/) section to find out more.

## Does Ethereum Classic have DeFi? {#does-ethereum-classic-have-defi}

Yes. A small, but growing decentralized finance ecosystem exists on Ethereum Classic, see the [finance](/apps/) app category for updates.

## Can I stake my ETC? {#can-i-stake-my-etc}

No, at least not as you would on a Proof of Stake blockchain. ETC is a Proof of Work blockchain, so you can only mine, not stake, to provide security to the network.

There may be some [lending protocols](/apps/) that allow you to loan out your ETC for a yield, but these are not part of the Ethereum Classic protocol itself, and come with counter-party risk.

## I heard that Ethereum Classic was 51% attacked. Is it safe to use? {#is-etc-safe-after-51-attacks}

In 2020, Ethereum Classic had a historically very low hashrate, which led to a series of 51% attacks. It is believed that attackers rented out hashrate and targeted exchanges with double spend attacks, who in total lost around $10m in ETC.

In response, Ethereum Classic clients and the wider ecosystem since implemented a number of countermeasures, such as longer confirmation times on exchanges, ECIP-1099, and MESS. Since these countermeasures have been in place, there have been no further 51% attacks. 

Moreover, since Ethereum's switch to Proof of Stake in 2022, ETC became the largest GPU-minable chain, increasing its hash rate by 50x to 100x since the last 51% attack. This has made it exceedingly unlikely that a pool of hashrate is available to rent out to perform another 51% attack, and even if it was, would be prohibitively expensive to do so without any guarantee of success.

As with all Proof of Work blockchains, the potential for 51% attacks to occur is a necessary part of the protocol's design. As time goes on and Ethereum Classic continues to no longer be attacked in this way, stakeholders can be increasingly confident that 51% attacks are a thing of the past. 

In any case, it does not make financial sense for 51% attackers to target small holders, and they aren't able to "steal" your ETC. Rather, they typically target exchanges by double-spending withdrawals. Historically, exchanges have been able to absorb these relatively small-scale attacks, and have implemented countermeasures as described.

MESS is no longer active by default. [[ecip-1110]] switched it off in Core-Geth at the [[spiral]] upgrade, block 19,250,000 on 2024-02-05.

::see-also{ids="attack-2020-08-a attack-2020-08-b attack-2020-08-c ecip-1100 ecip-1110 how-many-confirmations"}

## Why does it take so long to deposit ETC? {#how-many-confirmations}

After the 51% attacks of 2020, some exchanges set long deposit times for Ethereum Classic, and on 2020-08-08 Coinbase raised its ETC confirmation time to about two weeks. Long waits protect an exchange from double spends, but users wait longer for deposits to be credited.

The hashrate of ETC has grown by 50x to 100x since those attacks, which gives exchanges room to ask for fewer confirmations.

::see-also{ids="attack-2020-08-a attack-2020-08-b attack-2020-08-c is-etc-safe-after-51-attacks"}

## What is a Blockchain? {#what-is-a-blockchain}

A blockchain is a special type of distributed database. The most significant attribute of blockchains is that no one controls them! There is no one everybody needs to trust to manage it. That is why they are referred to as being trustless. Users submit tasks in _transactions_ that are grouped into _blocks_ that are linked together to form _chains_.

- [How does a blockchain work - Simply Explained](https://youtu.be/SSo_EIwHSd4)
- [Blockchain In 7 Minutes](https://youtu.be/yubzJw0uiE4)
- [Blockchain Technology for Dummies - Blockchain Explained Simply](https://youtu.be/2yJqjTiwpxM)
- [Blockchain Explained](https://youtu.be/QphJEO9ZX6s)

## What is Ether? {#what-is-ether}

Ether is Ethereum Classic's native cryptocurrency, traded on exchanges under the ticker ETC. New ether is created as a reward to miners, who validate the transactions and computations run on Ethereum Classic's EVM.

Ether and ETC denote the native cryptocurrency used to pay for tasks such as installing new smart contracts.
[What is Ether and Ethereum?](https://youtu.be/fjnovGRQrRE)

## What is Gas? {#what-is-gas}

Gas is the unit that measures the computing work a transaction needs, such as deploying a smart contract. Every transaction pays for its gas in ETC, which deters spam and allocates the network's resources.

- [Ethereum Gas Explained](https://youtu.be/hQ78FVSv-vs)
- [Ether vs Gas difference | Programmer explains](https://youtu.be/cZ0rYWJzeow)
- [Gas Price and Transaction Nonce](https://mirror.xyz/0x4B0728B9B1E45583bFb8bD738C9C6c8906f2841d/gYK5HwZjAHZuoZXb5FcwcKbGedfX7MbCNt7Dei6oyeM)
