---
title: Developer FAQs
summary: Frequently Asked Questions for those looking to contribute to or build applications on Ethereum Classic.
status: draft
order: 5
sources:
  - {url: https://chainlist.org/chain/61, title: Ethereum Classic on Chainlist}
  - {url: https://etccooperative.org/posts/2023-01-31-egd-etc-grants-dao-announcement-en, title: "BITMAIN, ANTPOOL and ETC Cooperative Launch ETC Grants DAO", date: 2023-01-31}
  - {url: https://etccooperative.org/posts/2024-12-05-q2-q3-reports, title: Staffing Changes and Q2 and Q3 Reports, date: 2024-12-05}
  - {url: https://ecips.ethereumclassic.org/ECIPs/ecip-1000, title: "ECIP 1000: ECIP Purpose and Guidelines"}
  - {url: https://github.com/ethereumclassic/ECIPs, title: ECIPs repository}
redirectFrom: [/faqs/developers]
relations:
  partOf: [faqs]
---

> Can't find an answer to your question here? Try asking in the ETC community [discord](/channels/) server. Specifically, you may find the ETC Discord's `#dev-general` channel of interest.

Want to learn how to build an application or protocol on top of Ethereum Classic? This page is for you.

## What kind of applications can I build on ETC? {#what-can-i-build-on-etc}

As ETC uses the turing-complete EVM, any kind of smart contract system can be deployed to ETC; from Multisigs, to DeFi, to NFTs, to wherever your dreams can take you. Any application that can be deployed to Ethereum can also be deployed to Ethereum Classic.

Some other chains have a history of censoring certain applications and transactions, so if you want to ensure your application runs exactly as programmed without downtime, censorship or third party interference, then consider deploying to Ethereum Classic!

For some examples of apps that have been deployed to Ethereum Classic, check out the [apps](/apps/) section.

## What's the difference between ETH and ETC when writing applications? {#eth-vs-etc-for-app-developers}

There is no difference when writing contracts; you can use the same developer tools and programming language (notably, Solidity) that you would with Ethereum.

The main difference with Ethereum is that ETC has a different app ecosystem, so the existing deployed contracts you can directly interact with are different. If you need to plug in to an existing asset on Ethereum, you could use a wrapped asset, [cross-chain bridges](/apps/), or you could even consider deploying your own version of these assets.

## How can I develop applications for Ethereum Classic? {#how-to-develop-apps}

Check out the [development guides](/development-guides/) section, as well as the [development](/development/) section for tutorials and tools to help you deploy to Classic.

## How do I deploy to the Ethereum Classic blockchain? {#how-to-deploy-to-etc}

First, acquire some ETC to pay for the gas to deploy your contract, then simply ensure you deploy to the Ethereum Classic network (Chain ID 61), rather than the Ethereum network (Chain ID 1).

::see-also{ids="mainnet"}

## Are there public RPC endpoints I can use to deploy to ETC? {#are-there-public-rpc-endpoints}

Yes. If you don't want to run, sync, and maintain your own Ethereum Classic node, there are a number of public endpoints available that are free to use.

Check out the [RPC Endpoints](/rpc-endpoints/) section, as well as [ChainList.org](https://chainlist.org/chain/61).

## Can I get funding to build on Ethereum Classic? {#can-i-get-funding}

There have been several programs to encourage development on ETC. One is the [ETC Grants DAO](/etc-grants-dao/), for which BITMAIN and ANTPOOL pledged $10M in July 2022. The ETC Cooperative left it in late 2024, and BITMAIN has run it since. Ask a program whether it is taking applications before you plan around it.

As Ethereum Classic has no centralized treasury, all contributions to the project are externally funded. This includes contributors donating their time, and financial incentives from third party funding.

## How can I help with development of Ethereum Classic protocol? {#how-to-help-protocol-development}

You can submit proposals for protocol upgrades through the [ECIP](/ecips/) process. You can help maintain client codebases by visiting the GitHub repositories of the [clients](/clients/) you'd like to help with.

::see-also{ids="ecip-1000"}
