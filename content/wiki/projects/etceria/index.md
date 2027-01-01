---
title: ETCeria
summary: A set of hexagon land tiles deployed as a contract on 2015-10-29, before the DAO fork, now traded through a marketplace contract on ETC.
status: draft
categories: [dapp]
links:
  - {kind: app, url: https://etceria.eth.limo/}
  - {kind: discord, url: https://discord.gg/nft-relics, label: NFT Relics Discord}
  - {kind: homepage, url: https://x.com/tschoerv}
  - {kind: repo, url: https://github.com/tschoerv/ETCeria_marketplace}
trust:
  openSource:
    repo: https://github.com/tschoerv/ETCeria_marketplace
  verifiedContracts: ["0x8F06AB435346B0143E26562BE961FAB8119aAd6b"]
  ipfsFrontend: https://etceria.eth.limo/
added: 2024-10-28
dapp:
  kinds: [nfts]
  contracts:
    - address: "0x169332Ae7D143E4B5c6baEdb2FEF77BFBdDB4011"
      label: ETCeria (2015)
    - address: "0x8F06AB435346B0143E26562BE961FAB8119aAd6b"
      label: ETCeriaMarketplace_v1pt1
sources:
  - {url: https://etc.blockscout.com/address/0x169332Ae7D143E4B5c6baEdb2FEF77BFBdDB4011, title: ETCeria contract on Blockscout}
  - {url: https://etc.blockscout.com/tx/0xdd65fae24847d9b4156aabb1c89156800fc112d8d6f7c56dcc87dd5f789de3d1, title: ETCeria contract creation, date: 2015-10-29}
  - {url: https://etc.blockscout.com/address/0x8F06AB435346B0143E26562BE961FAB8119aAd6b, title: ETCeriaMarketplace_v1pt1 on Blockscout}
  - {url: https://github.com/tschoerv/ETCeria_marketplace, title: tschoerv/ETCeria_marketplace}
---

ETCeria is the first unique set of digital collectables on Ethereum Classic from 2015. Initially underrecognized, the project gained traction when its contract was rediscovered and fully minted out in August, 2021.

ETCeria tiles are part of a digital landscape, comprising a 32x32 grid of hexagon-shaped tiles with varied elevation levels. 457 of these tiles are designated as ownable land and are freely tradable on the marketplace, offering a unique opportunity for collectors.

Listed by [tschoerv](https://x.com/tschoerv).

The original ETCeria contract was created at block 459,708 on 2015-10-29, so it sits in the shared history from before the [[dao-fork]] ([contract](https://etc.blockscout.com/address/0x169332Ae7D143E4B5c6baEdb2FEF77BFBdDB4011), [creation](https://etc.blockscout.com/tx/0xdd65fae24847d9b4156aabb1c89156800fc112d8d6f7c56dcc87dd5f789de3d1)). Trading runs through the verified ETCeriaMarketplace_v1pt1 contract, created on 2023-12-03, which wraps the 2015 contract with asks and bids ([marketplace](https://etc.blockscout.com/address/0x8F06AB435346B0143E26562BE961FAB8119aAd6b)). Its front end is a Next.js app served from IPFS at etceria.eth.limo ([repo](https://github.com/tschoerv/ETCeria_marketplace)).
