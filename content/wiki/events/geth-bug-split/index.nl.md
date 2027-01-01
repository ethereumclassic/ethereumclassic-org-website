---
title: Geth-bug splitst de ETC-keten
summary: Op 2021-09-03 splitste de consensusbug in go-ethereum die een week eerder Ethereum had gesplitst ook Ethereum Classic, waardoor niet-gepatchte Core-Geth v1.12.0-nodes en ongeveer 20% van de hashrate op de verkeerde keten achterbleven.
aliases: [CVE-2021-39137]
caption: De Geth-exploit zet niet-gepatchte Core-Geth-nodes op een minderheidsketen.
translation: machine
---

Een geheugencorruptiebug in de Geth-EVM, CVE-2021-39137, zorgde ervoor dat kwetsbare nodes voor een speciaal gemaakte transactie een andere state root berekenden. De bug werd op Ethereum uitgebuit bij blok 13107518, waardoor er een minderheidsketen afsplitste ([GitHub-advisory](https://github.com/advisories/GHSA-9856-9gg9-qcmq)) op 2021-08-27 ([AMBCrypto](https://ambcrypto.com/after-ethereum-it-was-ethereum-classics-turn-to-survive-the-geth-exploit/)). [[core-geth]] leverde de fix die dag in v1.12.1, die "een kritieke beveiligingskwetsbaarheid voor alle ondersteunde netwerken verhelpt" ([Core-Geth](https://github.com/etclabscore/core-geth/releases/tag/v1.12.1)). Volgens de pull request verhielp de wijziging "het EVM-probleem dat de split op mainnet veroorzaakte" ([Core-Geth](https://github.com/etclabscore/core-geth/pull/407)).

Op 2021-09-03 bereikte de exploit Ethereum Classic. [[stevan-lohja]] schreef dat "~20% van de hashrate van het ETC-mainnet was weggevallen", wat volgens hem miners en pools op de niet-gepatchte Core-Geth v1.12.0 waren. Operators van Core-Geth moesten overstappen op v1.12.1 of later. Operators van Hyperledger Besu niet, want "de kwetsbaarheid is specifiek voor distributies van Go-Ethereum". [[blockscout]], Ethercluster en [[expedition-explorer]] bleven op de juiste keten, en volgens een update van het bericht herstelde het netwerk "binnen 48 uur nadat de Geth-exploit was ingezet" ([Stevan Lohja](https://medium.com/@stevanlohja/ethereum-classic-chain-split-announcement-sept-03-2021-e5168e752305)). De dagelijkse uitgifte daalde tot 20.3k ETC, het laagste niveau in twee maanden ([AMBCrypto](https://ambcrypto.com/after-ethereum-it-was-ethereum-classics-turn-to-survive-the-geth-exploit/)).
