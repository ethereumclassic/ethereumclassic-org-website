---
title: Triforce
aliases: [Project Triforce, triforce.classix.dev, Triforce Dashboard]
summary: Network and client-diversity dashboard for Ethereum Classic, showing the nodes Classix runs on four clients in three regions, the reorgs they see and the devp2p peers they can reach.
iconBackground: dark
status: draft
categories: [tooling]
links:
  - {kind: homepage, url: https://triforce.classix.dev}
  - {kind: blog, url: https://classix.dev/project-triforce, label: Project Triforce}
platforms: [web]
sources:
  - {url: https://triforce.classix.dev, title: Triforce, date: 2026-11-30}
  - {url: https://classix.dev/project-triforce, title: Project Triforce, date: 2026-05-14}
  - {url: https://classix.dev/activity-2026-08, title: "Activity, August 2026", date: 2026-08-31}
  - {url: https://classix.dev/activity-2026-09, title: "Activity, September 2026", date: 2026-09-30}
  - {url: https://classix.dev/activity-2026-10, title: "Activity, October 2026", date: 2026-10-31}
  - {url: https://classix.dev/roadmap, title: The 2026 Classix Roadmap}
  # Logo: the three triangles from https://triforce.classix.dev/favicon.svg
added: 2026-11-30
seeAlso: [classix-rpc, etcnodes]
relations:
  maintainedBy: [classix]
---

[[classix]] announced Project Triforce on 2026-05-14 as a set of ETC nodes on three clients, in three regions, with three hosting providers and three sync modes, behind one public RPC endpoint. The dashboard at triforce.classix.dev is the public view of those nodes. Its own description on 2026-11-30 read

> a live, read-only view of twelve hosts in three triads (americas, apac, emea), each running one execution client at one facility, peered over a private WireGuard mesh and fronted by one geo-routed public endpoint.

Classix's [August 2026 report](https://classix.dev/activity-2026-08) records the dashboard's launch and the first two mainnet nodes, a Geth Classic snap node in Sydney and a Nethermind full node in Virginia. In September [[classix-rpc|rpc.classix.dev]] moved onto the grid, and the dashboard gained a peer explorer that plots every devp2p peer the nodes see ([September 2026 report](https://classix.dev/activity-2026-09)). The [October 2026 report](https://classix.dev/activity-2026-10) counts eleven live nodes and adds mining pools shown by name.

The page shows nodes running [[core-geth]], [[geth-classic]], Nethermind and Besu in the Americas, EMEA and Asia triads. For each node it gives the head block, how far it lags the others, block propagation delay, peer count, sync mode, country, client version and the machine's CPU, memory and disk. A divergence panel shows which chain each node is on, and a reorg table lists the reorgs seen. The page also shows recent blocks with the pool that mined each, the mempool with suggested gas prices, a health check for each regional RPC gate, and network history over a day, a week, a month and a year.

The [2026 Classix Roadmap](https://classix.dev/roadmap) counts the dashboard's peer list as its node registry, and its block height, peer, hashrate and difficulty figures as its public network statistics.
