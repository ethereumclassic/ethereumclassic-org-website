---
title: MintSearch
summary: A search engine served from IPFS whose listings live in a SearchIndexer contract on ETC, where anyone can pay to add a link with a description and keywords.
status: draft
categories: [dapp]
links:
  - {kind: app, url: https://bafybeiaoq6eqtulrd6djc4kvq4f2dhwkpfyrvdzlungjy3nqr2f7lyl3gi.ipfs.dweb.link}
  - {kind: discord, url: https://discord.gg/trF2umws}
trust:
  verifiedContracts: ["0x66ED0830C1099381707aCcf24BF584f9B1a5DB70"]
  ipfsFrontend: https://bafybeiaoq6eqtulrd6djc4kvq4f2dhwkpfyrvdzlungjy3nqr2f7lyl3gi.ipfs.dweb.link
added: 2025-07-03
dapp:
  kinds: [other]
sources:
  - {url: https://etc.blockscout.com/address/0x66ED0830C1099381707aCcf24BF584f9B1a5DB70, title: SearchIndexer contract on Blockscout}
  - {url: https://etc.blockscout.com/tx/0x2105dfb816f8dd5b7eb6205eb33dfd2bc6fa391c9c5491c814d6481866ec31f5, title: SearchIndexer creation transaction, date: 2025-07-03}
---

MintSearch is a search front end hosted on IPFS. Its index is a verified Solidity contract named SearchIndexer, deployed on Ethereum Classic on 2025-07-03 at block 22552748 ([creation transaction](https://etc.blockscout.com/tx/0x2105dfb816f8dd5b7eb6205eb33dfd2bc6fa391c9c5491c814d6481866ec31f5)). Each listing stores a link, an IPFS hash, a description, keywords and the owner's address. Adding a listing costs a fee set by the contract owner, and removal has its own fee ([contract source](https://etc.blockscout.com/address/0x66ED0830C1099381707aCcf24BF584f9B1a5DB70)).

Listed by Tanner Haidt.
