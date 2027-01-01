---
title: OpenRelay
summary: Infrastructure company behind the Rivet node service, which ran the ETC Cooperative's public RPC endpoint from 2023 until 2026.
status: draft
founded: "2018"
links:
  - {kind: homepage, url: https://rivet.cloud/}
  - {kind: github, url: https://github.com/openrelayxyz}
sources:
  - https://github.com/openrelayxyz
  - https://medium.com/ethereum-classic-labs/accessing-your-etc-endpoint-with-rivet-74e8a3aa338f
  - https://hackmd.io/@cUBb4hAvQciAEPoU2yfrzQ/Skd4X6MZw
  - https://ethereumclassic.org/blog/2020-09-23-core-devs-presentation-ecbp-1100-qa
  - https://medium.com/etc-core/ethereum-classic-labs-teams-up-with-openrelay-and-chainsafe-8248d1182612
  - https://etccooperative.org/posts/2023-01-02-the-ethereum-classic-rpc-url-is-changing-from-ethercluster-to-rivet-en
  - https://ethereumclassic.org/blog/2023-01-04-alert-migrate-your-etc-endpoints-from-ethercluster-to-rivet-by-july-1st-2023
  - https://etccooperative.org/posts/2023-08-17-presenting-first-round-etc-grants-dao-winner-plugeth-by-rivet-en
  - https://github.com/ethereumclassic/community-calls/blob/main/calls/20211221_005.md
  - https://github.com/ethereumclassic/community-calls/blob/main/calls/20241219_039.md
  - https://github.com/ethereumclassic/community-calls/blob/main/calls/20260911_059.md
  # Logo: GitHub avatar of openrelayxyz, https://avatars.githubusercontent.com/u/41436800, licence not stated.
seeAlso: [rivet, etc-cooperative-rpc, chainsafe]
---

OpenRelay builds Ethereum node infrastructure and runs the [[rivet]] RPC service.

In June 2020 [[etc-labs]] published a guide to reaching ETC endpoints through Rivet. On 2020-08-01 OpenRelay engineers co-wrote a diagnosis of an ETC chain split with the [[etc-cooperative]]. In September 2020 [[etc-core|ETC Labs Core]] presented the MESS finality proposal ([[ecip-1100]]), developed in consultancy with OpenRelay and [[chainsafe]].

On [[community-call-5]] (2021-12-21) the Cooperative said it had switched its public RPC endpoints to Rivet. It then moved its public endpoint from Ethercluster to etc.rivet.link and shut the old endpoint on 2023-07-01 ([[etc-cooperative-rpc]]). On call 39 (2024-12-19) it said it paid Rivet for the endpoint behind the ETC Blockscout instance. The Cooperative also presented OpenRelay's PluGeth work as a first-round [[etc-grants-dao]] winner.

[[community-call-59]] on 2026-09-11 reported that Rivet's ETC RPC had gone offline, and the rivet.cloud and openrelay.xyz websites were down in October 2026. Whether the company still operates is not known.
