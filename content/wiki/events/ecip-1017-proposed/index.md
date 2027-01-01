---
title: ECIP-1017 Monetary Policy Proposed
summary: On 2016-11-20 Matthew Mazur created ECIP-1017, which cuts ETC's block rewards by 20% every 5,000,000 blocks and caps supply at no more than 210.7 million ETC.
status: draft
kind: governance
chain: etc
date: 2016-11-20
caption: The 5M20 emission schedule is put forward.
sources:
  - {url: https://ecips.ethereumclassic.org/ECIPs/ecip-1017, title: "ECIP-1017: Monetary Policy and Final Modification to the Ethereum Classic Emission Schedule"}
  - {url: https://github.com/ethereumproject/ECIPs/pull/20, title: "Proposal: ECIP-1017", date: 2016-11-21}
  - {url: https://ethereumclassic.org/blog/2016-10-31-monetary-policy, title: "Instead of The Halvening, A Tithing for ETC", date: 2016-10-31}
  - {url: https://ethereumclassic.org/blog/2016-11-22-newsletter, title: "ETC Weekly Newsletter : Monetary Policy Update", date: 2016-11-22}
seeAlso: [ecip-1017, matthew-mazur, monetary-policy-statement, era-2, gotham]
---

[[matthew-mazur]] created [[ecip-1017]] on 2016-11-20 ([ECIP-1017](https://ecips.ethereumclassic.org/ECIPs/ecip-1017)) and opened it as pull request 20 on the ethereumproject ECIPs repository at 05:35 UTC the next day ([GitHub](https://github.com/ethereumproject/ECIPs/pull/20)). ETC then paid a static 5 ETC per block plus uncle rewards, a structure "set to continue in perpetuity". The proposal divides the chain into eras of 5,000,000 blocks and reduces all rewards by 20% on entering each new era, so the block reward drops to 4 ETC in era 2. If two uncles were included in every block forever, supply would not exceed 210.7M ETC ([ECIP-1017](https://ecips.ethereumclassic.org/ECIPs/ecip-1017)).

The proposal came out of a debate about the supply schedule. On 2016-10-31 [[carlos-graterol]] laid out two earlier options from Snaproll, a 10% cut every 3 million blocks or a 20% cut every 6 million, both aimed at a cap close to 210 million ETC ([ethereumclassic.org](https://ethereumclassic.org/blog/2016-10-31-monetary-policy)). The newsletter of 2016-11-22 announced that the proposal "by @Snaproll is now officially out as ECIP-1017" and pointed readers to the #monetary_policy channel on Slack ([ethereumclassic.org](https://ethereumclassic.org/blog/2016-11-22-newsletter)). The pull request was merged on 2017-01-19 ([GitHub](https://github.com/ethereumproject/ECIPs/pull/20)).
