---
title: MESS gaat aan
summary: Core-Geth-nodes op het ETC-mainnet passen vanaf blok 11,380,000 MESS (ECBP-1100) toe, een clientregel die na de aanvallen van augustus 2020 weerstand biedt tegen diepe reorgs.
caption: Clients bieden weerstand tegen diepe reorgs na 2020.
translation: machine
---

MESS (Modified Exponential Subjective Scoring) is vastgelegd in [[ecip-1100]], aangemaakt op 2020-09-09. Het is een regel aan de kant van de client, geen hard fork. Een node vraagt van een concurrerend ketensegment meer totale moeilijkheid dan zijn eigen keten, in een verhouding die groeit met de tijd sinds de gemeenschappelijke voorouder, van ongeveer 1 voor korte mini-forks tot 31 keer voor segmenten van ongeveer zeven uur oud. Geweigerde blokken worden bewaard als zijketen, zodat een zwaardere keten later nog kan winnen.

[[core-geth]] zette de regel aan bij blok 11,380,000, gemined op 2020-10-11 om 06:42 UTC, na tests op Mordor vanaf blok 2,380,000. De regel volgde op de drie 51%-aanvallen van augustus 2020 ([[attack-2020-08-a]], [[attack-2020-08-b]], [[attack-2020-08-c]]).

[[ecip-1110]] zette MESS standaard uit bij blok 19,250,000, hetzelfde blok als de upgrade [[spiral]] in 2024.
