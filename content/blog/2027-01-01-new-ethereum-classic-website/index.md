---
title: Entering 2027 with a NeoClassic Website
summary: The Ethereum Classic website has been rebuilt, with a fresh NeoClassic brand, a tracker for the PQAI upgrades, a timeline from block 0, charts back to 2015 and a page for every ECIP.
date: 2027-01-01
authors: [istora-mandiri]
tags: [announcement, development]
image: ./home-dark.webp
imageAlt: The new homepage in its dark theme, a dithered green statue of Lady Justice holding her scales beside the words Code is Law
ogImage: ./lady-justice.png
---

We rebuilt ethereumclassic.org from scratch. Lady Justice greets you on the new homepage, and scrolling takes you past her plinth, sword, scales and blindfold, one for each principle behind Ethereum Classic. Below her are the latest news, the chain's history drawn as a circuit board, and live figures from the network.

The old posts, videos and guides came with us, and old addresses lead to the new pages.

## Follow the PQAI Upgrades

Two network upgrades are planned for 2027. [Wasp](/wasp/) is due on mainnet in the first quarter and lets ordinary accounts run contract code. [Stinger](/stinger/) is due in the second, and lets accounts move to signatures that a quantum computer can't forge.

Every node has to update for both, which makes this a good year to change client too. Core-Geth runs on 92% of the 487 nodes we count, so a bug in it would reach most of the network. The [PQAI page](/pqai/) tracks the move to an even split across five clients. Pick one and it gives you the commands to install, start and update it.

![The PQAI page, with the upgrade schedule on the left and a diagram on the right where Core-Geth's share of nodes narrows from 92% today to a target of 49%](./pqai.webp)

## Read the History From Block 0

The [Timeline](/timeline/) has 235 entries, from the launch of Frontier in 2015 to the forks still to come. Filter it to [forks](/timeline/?type=fork) to find an upgrade and its block number, or to incidents to read about The DAO and the 51% attacks. [ETC Only](/timeline/?etc=1#timeline-view) leaves out what happened on Ethereum after the split.

![The timeline filtered to forks, starting with Frontier, Ice Age, Homestead and the DAO Fork](./timeline.webp)

## Check the Chain's Numbers

[Stats](/stats/) shows the network as it is now, with hashrate, supply, fees, nodes and the date of the next reward reduction. The chain figures come from public nodes run by different providers, and two of them have to agree before we show a number.

There are also 28 [charts](/stats/charts/) of how it got here. The hashrate chart starts on 2015-07-31, the day after genesis, and the jump in 2022 is miners arriving from Ethereum after the Merge.

![The hashrate chart from 2015 to the end of 2026, flat until 2022, with peaks above 300 TH/s in 2022 and 2025](./hashrate-chart.webp)

Look for Projected Vindication Day too. It estimates when Ethereum Classic will have more total work behind it than Ethereum had when it gave up mining. Today's estimate is in May 2033, and it moves with the hashrate.

## Look Up Any ECIP

All 99 Ethereum Classic Improvement Proposals have a page here, with the people who wrote them and the forks that shipped them. The [table](/ecips/) filters by status and type, so you can see the [14 that are final](/ecips/?status=final) or go through the drafts.

![The ECIP table filtered to the 14 final proposals](./ecips.webp)

## Find Wallets, Exchanges and People

The site has pages for 578 projects that have supported ETC over the years. The [wallets](/wallets/), [exchanges](/exchanges/) and [apps](/apps/) still running are listed by what they do. The 209 that closed or dropped ETC keep their pages under [Retired](/retired/), and where a project's own site has gone we link to an archived copy if there is one.

[People](/people/) covers those who built, funded and wrote about Ethereum Classic, with links to their work. Everything connects in the [Atlas](/atlas/), a map where each dot is a page and each line is a link between two of them.

![The Atlas, a map of coloured dots with clusters around Exchanges, Wallets, Retired, Videos and the ETC Cooperative](./atlas.webp)

## Search Without Algolia

Press `/` on any page to search the wiki, posts, videos and news at once. Results are grouped by kind, and a fork or project you name comes up first. [Explore](/explore/) has the same search with places to start below it.

![Search results for Thanos, with the fork first, then an event, a person and a mining program](./search.webp)

The old site sent searches to Algolia, an outside company. We no longer use it. The new search runs on [Pagefind](https://pagefind.app/), which builds an index of the site each time we publish. Your browser downloads the parts of that index it needs from our server and does the searching itself, so what you type isn't sent to another company.

It also leaves us with no search key to protect. We had to treat Algolia's as copied after the [November security incident](/blog/2026-12-05-security-advisory-website-build-pipeline-incident/).

## Keep Up With the News

[News](/news/) puts our posts, videos, client releases and press coverage in one place. To follow along without visiting, subscribe to one of the [feeds](/feeds/).

## Languages, Privacy and Data

The site comes in 17 languages, and in light and dark themes. Most translations are made by machine, and a page without one shows the English. If something reads badly in your language, please send a correction.

We set no cookies and run no tracking scripts or ads. Fonts come from our own server, and a video player loads only when you press play. The [legal page](/legal/) has the details.

Developers and AI agents can add `.md` to the address of a post or wiki page to get it as Markdown. [llms.txt](/llms.txt) lists what is here, and the whole set of links between pages is one download at [graph.json](/graph.json).

## Help Us Improve It

Nobody owns Ethereum Classic, and this site is open for anyone to change. Posts and wiki pages have a pencil to edit them and a flag to report a problem. The code and all the content are [on GitHub](https://github.com/ethereumclassic/ethereumclassic-org-website).

If you work with an AI agent, it can open pull requests too. In the coming weeks we'll publish instructions written for agents, covering how to add or correct a page, check the change and send it in for review.

If your project is missing, or we got something wrong about it, please tell us.

## Happy New Year

Ethereum Classic starts 2027 with two upgrades on the way, five clients to run them and a new home on the web. We like its chances.

Happy New Year, and onward! 🐐
