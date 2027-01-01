---
title: CypherGoat
summary: A non-custodial swap aggregator that compares rates from partner exchanges, with ETC on both sides of its swaps and no account on its own interface.
status: stub
categories: [exchange]
iconBackground: light
links:
  - {kind: homepage, url: https://cyphergoat.com}
  - {kind: repo, url: https://github.com/CypherGoat/web}
trust:
  openSource:
    repo: https://github.com/CypherGoat/web
    license: AGPL-3.0
exchange:
  kinds: [cross-chain-swap]
  kyc: optional
sources:
  - {url: https://cyphergoat.com, title: CypherGoat}
  - {url: https://github.com/CypherGoat/web, title: CypherGoat web on GitHub}
---

CypherGoat queries partner swap services live and routes a swap through the one with the best rate, without holding funds itself. ETC is in both its send and receive lists. Its own interface asks for no email or account, but partners apply their own verification policies ([cyphergoat.com](https://cyphergoat.com)). The web interface is published under AGPL-3.0 ([repo](https://github.com/CypherGoat/web)).
