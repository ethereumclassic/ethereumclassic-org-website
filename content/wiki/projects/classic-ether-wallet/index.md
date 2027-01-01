---
title: Classic Ether Wallet
summary: Browser wallet for Ethereum Classic, a 2016 fork of MyEtherWallet, whose domain was hijacked in 2017. It is no longer maintained and its old address is not safe to use.
aliases: [ClassicEtherWallet, CEW]
status: draft
categories: [wallet]
links:
  - {kind: repo, url: https://github.com/ethereumclassic/etherwallet}
lifecycle:
  status: retired
  since: 2018-12-09
wallet:
  kinds: [web, browser-extension]
  custody: self
trust:
  openSource:
    repo: https://github.com/ethereumclassic/etherwallet
    license: MIT
sources:
  - {url: https://github.com/ethereumclassic/etherwallet, title: ethereumclassic/etherwallet (archived)}
  - {url: https://ethereumclassic.org/blog/2016-07-25-call-for-action, title: Call for Action, date: 2016-07-25}
  - {url: https://web.archive.org/web/20160801035020/http://classicetherwallet.com/, title: ClassicEtherWallet v2.8, date: 2016-08-01}
  - {url: https://ethereumclassic.org/blog/2017-10-25-all-thats-new-in-classic-october-edition, title: "All That's New in Classic, October Edition", date: 2017-10-25}
  - {url: https://threatpost.com/classic-ether-wallet-compromised-via-social-engineering/126657/, title: Classic Ether Wallet Compromised via Social Engineering, date: 2017-07-03}
relations:
  forkOf: [myetherwallet]
seeAlso: [classic-ether-wallet-hijack, ethereum-commonwealth, dexaran]
---

Do not enter a key at classicetherwallet.com. The wallet is gone, and on 2026-12-31 the address redirected to a domain seller.

Classic Ether Wallet let people hold ETC without running a node. It was a fork of [[myetherwallet]] that made keys and signed transactions in the browser ([GitHub](https://github.com/ethereumclassic/etherwallet)). The ETC blog pointed to it on 2016-07-25, five days after the chain split ([ETC blog](https://ethereumclassic.org/blog/2016-07-25-call-for-action)). It also came as a Chrome extension, which had over 8,000 installs by October 2017 ([ETC blog](https://ethereumclassic.org/blog/2017-10-25-all-thats-new-in-classic-october-edition)).

On 2017-06-29 an attacker talked the wallet's web host into handing over the domain and served a copy that stole private keys ([Threatpost](https://threatpost.com/classic-ether-wallet-compromised-via-social-engineering/126657/)). The code itself was not at fault. [[classic-ether-wallet-hijack]] has the times and the losses.

[[dexaran]] of [[ethereum-commonwealth]] sent changes to it in 2018. The last commit is from 2018-12-09, and the repository is archived ([GitHub](https://github.com/ethereumclassic/etherwallet)).
