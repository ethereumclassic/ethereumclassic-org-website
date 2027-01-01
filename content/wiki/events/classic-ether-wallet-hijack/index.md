---
title: Classic Ether Wallet Domain Hijacked
summary: On 2017-06-29 an attacker talked the web host 1&1 into handing over classicetherwallet.com and used it to steal private keys, with reported losses near $300,000 in ETC.
aliases: [Classic Ether Wallet Hack]
status: draft
kind: incident
chain: etc
date: 2017-06-29
time: "22:00"
dateEnd: 2017-06-30
caption: An attacker takes the wallet's domain and copies users' keys.
sources:
  - {url: https://www.ibtimes.co.uk/classic-ether-wallet-has-been-hacked-do-not-use-it-send-currency-1628479, title: "Classic Ether Wallet Has Been Hacked, Do Not Use It to Send Currency", date: 2017-06-30}
  - {url: https://www.bleepingcomputer.com/news/security/classic-ether-wallet-hacked-users-report-massive-losses/, title: "Classic Ether Wallet Hacked, Users Report Massive Losses", date: 2017-07-02}
  - {url: https://threatpost.com/classic-ether-wallet-compromised-via-social-engineering/126657/, title: Classic Ether Wallet Compromised via Social Engineering, date: 2017-07-03}
seeAlso: [ethereum-commonwealth]
---

At about 23:00 BST on 2017-06-29 (22:00 UTC) someone called customer support at the German web host 1and1, posed as the owner of Classic Ether Wallet and was given control of the domain's registration. They pointed the domain at their own server ([IBTimes](https://www.ibtimes.co.uk/classic-ether-wallet-has-been-hacked-do-not-use-it-send-currency-1628479)). The hijacked site ran "code to copy private key which is typed in by user and sends it to the hacker" ([Threatpost](https://threatpost.com/classic-ether-wallet-compromised-via-social-engineering/126657/)).

At 01:23 UTC on 2017-06-30, the time encoded in the tweet's ID, the @eth_classic account posted "*Warning* We have reason to believe" that the wallet's site "has been hijacked. Do not use!!" A few hours later the ETC team had the domain blacklisted on Cloudflare, which showed visitors a phishing warning ([BleepingComputer](https://www.bleepingcomputer.com/news/security/classic-ether-wallet-hacked-users-report-massive-losses/)). The team told IBTimes "There was nothing wrong with the code of Classic Ether Wallet. It was a social engineering attack" (IBTimes).

Victims shared the addresses their funds went to. One lost 800 ETC ($14,500) and another 201 ETC ($3,600). BleepingComputer put the total from reported cases at nearly $300,000 worth of ETC, moved on in small transactions to many accounts (BleepingComputer). Keys created before 2017-06-29 stayed safe for users who kept away from the site (IBTimes).
