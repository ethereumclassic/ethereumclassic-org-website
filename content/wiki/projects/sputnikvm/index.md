---
title: SputnikVM
summary: Ethereum virtual machine in Rust that ETCDEV began in 2017 for Ethereum Classic, continued since as Rust EVM.
aliases: [Rust EVM, sputnikvm-dev]
status: draft
categories: [tooling]
links:
  - {kind: repo, url: https://github.com/ETCDEVTeam/sputnikvm}
  - {kind: repo, url: https://github.com/rust-ethereum/evm, label: Rust EVM}
lifecycle:
  status: retired
  since: 2018-12-03
trust:
  openSource:
    repo: https://github.com/ETCDEVTeam/sputnikvm
    license: Apache-2.0
sources:
  - {url: https://github.com/ETCDEVTeam/sputnikvm, title: ETCDEVTeam/sputnikvm}
  - {url: https://ethereumclassic.org/blog/2017-04-19-newsletter, title: ETC newsletter, date: 2017-04-19}
  - {url: https://ethereumclassic.org/blog/2017-10-25-all-thats-new-in-classic-october-edition, title: "All That's New in Classic, October Edition", date: 2017-10-25}
  - {url: https://github.com/ethereumproject/go-ethereum/releases/tag/v4.2.0, title: Classic Geth v4.2.0, date: 2018-01-03}
  - {url: https://ethereumclassic.org/blog/2018-03-02-longterm-outlook-for-etc, title: Longterm Outlook for ETC, date: 2018-03-02}
  - {url: https://crates.io/crates/sputnikvm, title: sputnikvm on crates.io}
  - {url: https://github.com/rust-ethereum/evm, title: rust-ethereum/evm}
seeAlso: [etcdev, etcdev-shutdown, wei-tang, igor-artamonov]
---

SputnikVM runs Ethereum contracts outside a full client. [[etcdev]] wrote it in Rust as an "efficient, pluggable virtual machine for different Ethereum-based blockchains", with Ethereum Classic first on its list of supported networks ([README](https://github.com/ETCDEVTeam/sputnikvm)). The ETC newsletters followed the work from March 2017, and by 2017-04-19 most operations were in place ([newsletter](https://ethereumclassic.org/blog/2017-04-19-newsletter)). [[wei-tang]] joined ETCDEV that month and worked on it.

It reached users in two ways. A development tool, sputnikvm-dev, let people test contracts for ETC and worked with Truffle ([ETC blog](https://ethereumclassic.org/blog/2017-10-25-all-thats-new-in-classic-october-edition)). Classic Geth v4.2.0 could also run contracts on it, switched on with `--sputnikvm`, from 2018-01-03 ([GitHub](https://github.com/ethereumproject/go-ethereum/releases/tag/v4.2.0)). ETCDEV planned to build its sidechains around it and showed experiments in a browser and on embedded devices ([ETC blog](https://ethereumclassic.org/blog/2018-03-02-longterm-outlook-for-etc)).

ETCDEV closed on 2018-12-03 ([[etcdev-shutdown]]), three weeks after the last `sputnikvm` package was published ([crates.io](https://crates.io/crates/sputnikvm)). The code lived on as Rust EVM. Its README says it was called SputnikVM when it began in 2017 and has been rewritten several times, and that it now runs in Frontier, the Ethereum layer for Polkadot ([GitHub](https://github.com/rust-ethereum/evm)).
