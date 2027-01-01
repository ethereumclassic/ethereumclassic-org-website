---
title: Rivet
summary: A hosted blockchain RPC service that carried the ETC Cooperative's public mainnet endpoint, etc.rivet.link, after Ethercluster was retired in 2023.
iconBackground: light
status: draft
categories: [rpc]
links:
  - {kind: homepage, url: https://rivet.cloud}
lifecycle:
  status: retired
  since: 2026-03-03
rpc:
  endpoints:
    - {url: https://etc.rivet.link, label: Rivet}
sources:
  - {url: https://etccooperative.org/posts/2023-01-02-the-ethereum-classic-rpc-url-is-changing-from-ethercluster-to-rivet-en, title: The Ethereum Classic RPC URL is changing from Ethercluster to Rivet, date: 2023-01-02}
  - {url: https://ethereumclassic.org/blog/2023-01-04-alert-migrate-your-etc-endpoints-from-ethercluster-to-rivet-by-july-1st-2023, title: "Alert: Migrate Your ETC Endpoints From Ethercluster to Rivet by July 1st, 2023", date: 2023-01-04}
  - {url: https://ethereumclassic.org/blog/2023-07-26-ethereum-classic-list-of-public-endpoints, title: Ethereum Classic List of Public Endpoints, date: 2023-07-26}
  - {url: https://github.com/ethereum-lists/chains/blob/master/_data/chains/eip155-61.json, title: ethereum-lists chain 61}
seeAlso: [etc-cooperative]
---

On 2023-01-02 the ETC Cooperative announced that it would retire its Ethercluster RPC endpoint and move the public ETC mainnet endpoint to Rivet, a blockchain cloud service, by 2023-07-01 ([ETC Cooperative](https://etccooperative.org/posts/2023-01-02-the-ethereum-classic-rpc-url-is-changing-from-ethercluster-to-rivet-en), [ethereumclassic.org](https://ethereumclassic.org/blog/2023-01-04-alert-migrate-your-etc-endpoints-from-ethercluster-to-rivet-by-july-1st-2023)). The switch to https://etc.rivet.link took place on 2023-07-24, and the Mordor endpoint moved to rpc.mordor.etccooperative.org at the same time ([endpoint list](https://ethereumclassic.org/blog/2023-07-26-ethereum-classic-list-of-public-endpoints)). The Rivet URL is still the first entry for chain 61 in [ethereum-lists](https://github.com/ethereum-lists/chains/blob/master/_data/chains/eip155-61.json), but neither rivet.cloud nor etc.rivet.link works any more.
