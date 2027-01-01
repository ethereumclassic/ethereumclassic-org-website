---
title: in Argentum Veritas
summary: An ETC project around the fixed-supply IAV ERC-20 token, with a fixed-rate ETC swap contract, a zero-rake poker client, an NFT auction house and a web3 chat.
status: draft
categories: [dapp]
links:
  - {kind: app, url: https://inargentumveritas.app, label: In Argentum Veritas}
  - {kind: app, url: https://AH.inArgentumVeritas.app, label: NFT Auction House}
  - {kind: x, url: https://x.com/ArgentumVeritas}
  - {kind: app, url: https://chat.inArgentumVeritas.app, label: web3chat}
  - {kind: discord, url: https://discord.gg/Mh6Mz35G48}
  - {kind: explorer, url: https://blockscout.com/etc/mainnet/address/0x09a9E6D00B07f7C991b98575F75d16811C9c50a4/contracts, label: Verified source}
  - {kind: github, url: https://github.com/inargentumveritas}
trust:
  verifiedContracts: ["0x09a9E6D00B07f7C991b98575F75d16811C9c50a4"]
  ipfsFrontend: https://bafybeigup45p3lddcclqx6o57js37bmlszzepb4lw434iu262rdbjbxrxe.ipfs.dweb.link/
added: 2023-06-07
dapp:
  kinds: [games]
  contracts:
    - address: "0x09a9E6D00B07f7C991b98575F75d16811C9c50a4"
      label: IAV token (ERC-20)
    - address: "0xDc9f0C8F72E0C77c11CCB0c91cC809FcbE580c0b"
      label: IAVSWAPv2 swap
sources:
  - {url: https://inargentumveritas.app, title: In Argentum Veritas | IAV Token}
  - {url: https://blockscout.com/etc/mainnet/address/0x09a9E6D00B07f7C991b98575F75d16811C9c50a4, title: IAV token on Blockscout}
  - {url: https://blockscout.com/etc/mainnet/address/0xDc9f0C8F72E0C77c11CCB0c91cC809FcbE580c0b, title: IAVSWAPv2 on Blockscout}
seeAlso: [iav-auction-house]
---

In Argentum Veritas builds on Ethereum Classic around the IAV token, an ERC-20 with 15 decimals and a hard cap of 2,000,000 tokens with no mint or admin functions ([site](https://inargentumveritas.app), [token](https://blockscout.com/etc/mainnet/address/0x09a9E6D00B07f7C991b98575F75d16811C9c50a4)). The IAVSWAPv2 contract sells and buys IAV at a fixed 1 IAV = 0.001 ETC with a 0.3% fee each way ([swap](https://blockscout.com/etc/mainnet/address/0xDc9f0C8F72E0C77c11CCB0c91cC809FcbE580c0b)).

A whitepaper dated May 2026 describes IAV Poker, a zero-rake poker client that settles in IAV, with a built-in encrypted wallet and a SHA-256 commit-reveal shuffle. Downloads are offered for Windows, Linux and Android. The project also runs the [[iav-auction-house]] for NFTs, a web3 chat and the WRAITHS NFT collection.
