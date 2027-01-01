---
title: Geth Classic uitgebracht
summary: Op 2026-07-04 verscheen Geth Classic v1.17.3-etc.1 als eerste stabiele release van een nieuwe ETC-client, gebouwd als een minimale Proof-of-Work-fork van upstream go-ethereum.
aliases: [Geth Classic v1.17.3-etc.1]
caption: Een nieuwe ETC-client, geforkt van upstream go-ethereum.
translation: machine
---

[[geth-classic]] v1.17.3-etc.1 werd op 2026-07-04 om 22:35 UTC gepubliceerd, de eerste release van het project die niet als pre-release was gemarkeerd. Een pre-release v1.16.8-etc.1 was op 2026-03-31 verschenen, en v1.17.4-etc.1 volgde op 2026-08-02 ([releases](https://github.com/go-ethereum-classic/go-ethereum-classic/releases)).

[[diego-ll]] presenteerde de client op [[community-call-55]] op 2026-06-26. Hij omschreef die als een nieuwe fork van upstream go-ethereum met "ongeveer negen" commits bovenop een gekozen release, die Proof of Work en ETC-specifieke zaken zoals het monetaire beleid en de activeringsblokken van hard forks weer toevoegen, met [[core-geth]] als bron van waarheid. De Proof-of-Work-code die go-ethereum na de Merge had verwijderd, moest weer tot leven worden gewekt om met de moderne architectuur te compileren. Hij zei dat core-geth op termijn kon worden uitgefaseerd ten gunste van Geth Classic, maar dat hij core-geth zou blijven onderhouden en niemand tot migratie zou dwingen. Een eenrichtingsmigratie van de database van core-geth naar Geth Classic werd getest ([Community Call 55](https://github.com/ethereumclassic/community-calls/blob/main/calls/20260626_055.md)).
