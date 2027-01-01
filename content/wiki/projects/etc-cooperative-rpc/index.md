---
title: ETC Cooperative RPC
summary: The public Mordor testnet RPC endpoint funded by the ETC Cooperative. Its mainnet endpoint moved from Ethercluster to Rivet in July 2023 and no longer resolves.
aliases: [ETC Cooperative (Mordor)]
status: draft
categories: [rpc]
links:
  - {kind: homepage, url: https://etccooperative.org, label: ETC Cooperative}
rpc:
  endpoints:
    - {url: https://rpc.mordor.etccooperative.org/, network: mordor, label: ETC Cooperative (Mordor), archive: true}
sources:
  - {url: https://etccooperative.org/posts/2023-01-02-the-ethereum-classic-rpc-url-is-changing-from-ethercluster-to-rivet-en, title: The Ethereum Classic RPC URL Is Changing From Ethercluster to Rivet, date: 2023-01-02}
  - {url: https://etccooperative.org/posts/2023-06-24-important-announcement-migrate-the-etc-and-mordor-rpc-endpoints-by-july-24-2023-en, title: Migrate the ETC and Mordor RPC Endpoints by July 24 2023, date: 2023-06-24}
  - {url: https://ethereumclassic.org/blog/2023-07-26-ethereum-classic-list-of-public-endpoints, title: Ethereum Classic List of Public Endpoints, date: 2023-07-26}
  - {url: https://chainlist.org/chain/63, title: Mordor on Chainlist}
  - {url: https://rpc.mordor.etccooperative.org, title: Probe of rpc.mordor.etccooperative.org, date: 2026-11-20}
  - {url: https://etc.rivet.link, title: Probe of etc.rivet.link, date: 2026-11-20}
relations:
  maintainedBy: [etc-cooperative]
---

The [[etc-cooperative]] funded a public RPC service for ETC under the Ethercluster name. On 2023-01-02 it announced that the mainnet endpoint would move to Rivet, a hosted node service ([announcement](https://etccooperative.org/posts/2023-01-02-the-ethereum-classic-rpc-url-is-changing-from-ethercluster-to-rivet-en)). The switch happened on 2023-07-24, with mainnet at `https://etc.rivet.link` and the [[mordor|Mordor]] testnet at `https://rpc.mordor.etccooperative.org` ([migration notice](https://etccooperative.org/posts/2023-06-24-important-announcement-migrate-the-etc-and-mordor-rpc-endpoints-by-july-24-2023-en), [endpoint list](https://ethereumclassic.org/blog/2023-07-26-ethereum-classic-list-of-public-endpoints)).

The Mordor endpoint still works. The mainnet address no longer resolves, and [Chainlist](https://chainlist.org/chain/61) keeps a list of live mainnet endpoints.
