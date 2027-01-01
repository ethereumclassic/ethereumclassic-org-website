---
title: Stampery
summary: A blockchain timestamping service that anchored hashes of customer data to Bitcoin and Ethereum Classic, among other chains, from around 2016.
status: draft
categories: [dapp]
links:
  - {kind: homepage, url: https://stampery.com/}
  - {kind: repo, url: https://github.com/stampery/node, label: Node.js API client}
lifecycle:
  status: retired
  since: 2026-08-07
  note: The site is down
added: 2020-02-11
dapp:
  kinds: [identity]
sources:
  - {url: https://www.researchgate.net/publication/308033741_Stampery_Blockchain_Timestamping_Architecture_BTA, title: Stampery Blockchain Timestamping Architecture (BTA)}
  - {url: https://www.ccn.com/stampery-demonstrates-timestamping-public-blockchains-like-bitcoin-litecoin/, title: Stampery Demonstrates Timestamping on Public Blockchains like Bitcoin and Litecoin}
  - {url: https://ethereumclassic.org/blog/2017-04-13-newsletter, title: ETC Newsletter, date: 2017-04-13}
  - {url: https://github.com/stampery/node, title: Stampery API for NodeJS}
  - {url: https://stampery.com/, title: Liveness probe of stampery.com, date: 2026-10-29}
  - {url: https://web.archive.org/cdx/search/cdx?url=stampery.com&output=json&fl=timestamp%2Cstatuscode&from=20251029, title: Wayback Machine captures of stampery.com, date: 2026-10-29}
---

Stampery certified documents and data by hashing them and anchoring the hashes to public blockchains, so a proof of existence could be checked without Stampery itself ([API client](https://github.com/stampery/node)). Its Blockchain Timestamping Architecture whitepaper lists Ethereum Classic livenet as chain ID 2, next to Bitcoin ([BTA whitepaper](https://www.researchgate.net/publication/308033741_Stampery_Blockchain_Timestamping_Architecture_BTA)). The company later announced that every certification would be anchored to Bitcoin, Litecoin, Ethereum and Ethereum Classic at once ([CCN](https://www.ccn.com/stampery-demonstrates-timestamping-public-blockchains-like-bitcoin-litecoin/)).

The [2017-04-13 ETC newsletter](https://ethereumclassic.org/blog/2017-04-13-newsletter) pointed out that Stampery used the ETC chain, not Ethereum, and linked a Let's Talk ETC interview with Daniele Levi about the service. The stampery.com site has been down since 2026-08-07.
