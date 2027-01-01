---
title: 2027 in met een NeoClassic-website
summary: De website van Ethereum Classic is opnieuw gebouwd, met een frisse NeoClassic-huisstijl, een tracker voor de PQAI-upgrades, een tijdlijn vanaf blok 0, grafieken tot terug in 2015 en een pagina voor elke ECIP.
imageAlt: De nieuwe homepage in het donkere thema, een geraster groen beeld van Vrouwe Justitia met haar weegschaal naast de woorden Code is Law
translation: machine
---

We hebben ethereumclassic.org vanaf nul opnieuw gebouwd. Vrouwe Justitia begroet je op de nieuwe homepage, en als je scrolt kom je langs haar sokkel, zwaard, weegschaal en blinddoek, één voor elk principe achter Ethereum Classic. Daaronder staan het laatste nieuws, de geschiedenis van de keten getekend als printplaat en actuele cijfers van het netwerk.

De oude berichten, video's en handleidingen zijn mee verhuisd, en oude adressen leiden naar de nieuwe pagina's.

## Volg de PQAI-upgrades

Voor 2027 staan er twee netwerkupgrades gepland. [Wasp](/wasp/) wordt in het eerste kwartaal op het mainnet verwacht en laat gewone accounts contractcode uitvoeren. [Stinger](/stinger/) volgt in het tweede en laat accounts overstappen op handtekeningen die een kwantumcomputer niet kan vervalsen.

Voor beide moet elke node worden bijgewerkt, dus dit is ook een goed jaar om van client te wisselen. Core-Geth draait op 92% van de 487 nodes die we tellen, dus een fout erin zou het grootste deel van het netwerk raken. De [PQAI-pagina](/pqai/) volgt de weg naar een gelijke verdeling over vijf clients. Kies er een en je krijgt de commando's om hem te installeren, te starten en bij te werken.

![De PQAI-pagina, met links het upgradeschema en rechts een diagram waarin het aandeel van Core-Geth in de nodes krimpt van 92% nu naar een doel van 49%](./pqai.webp)

## Lees de geschiedenis vanaf blok 0

De [Tijdlijn](/timeline/) telt 235 vermeldingen, van de lancering van Frontier in 2015 tot de forks die nog komen. Filter op [forks](/timeline/?type=fork) om een upgrade en het bijbehorende bloknummer te vinden, of op incidenten om te lezen over The DAO en de 51%-aanvallen. [Alleen ETC](/timeline/?etc=1#timeline-view) laat weg wat er na de splitsing op Ethereum gebeurde.

![De tijdlijn gefilterd op forks, te beginnen met Frontier, Ice Age, Homestead en de DAO Fork](./timeline.webp)

## Controleer de cijfers van de keten

[Statistieken](/stats/) toont het netwerk zoals het nu is, met hashrate, voorraad, transactiekosten, nodes en de datum van de volgende verlaging van de beloning. De cijfers over de keten komen van openbare nodes van verschillende aanbieders, en twee daarvan moeten het eens zijn voordat we een getal tonen.

Er zijn ook 28 [grafieken](/stats/charts/) die laten zien hoe het zover is gekomen. De hashrategrafiek begint op 2015-07-31, de dag na genesis, en de sprong in 2022 zijn miners die na de Merge van Ethereum kwamen.

![De hashrategrafiek van 2015 tot eind 2026, vlak tot 2022, met pieken boven 300 TH/s in 2022 en 2025](./hashrate-chart.webp)

Zoek ook naar Verwachte dag waarop ETC gelijk krijgt. Daar staat een schatting van wanneer er achter Ethereum Classic meer totaal werk zit dan Ethereum had toen het met minen stopte. De schatting van vandaag ligt in mei 2033, en ze schuift mee met de hashrate.

## Zoek elke ECIP op

Alle 99 Ethereum Classic Improvement Proposals hebben hier een pagina, met de mensen die ze schreven en de forks die ze hebben ingevoerd. De [tabel](/ecips/) is te filteren op status en type, zodat je de [14 definitieve](/ecips/?status=final) kunt bekijken of door de concepten kunt bladeren.

![De ECIP-tabel gefilterd op de 14 definitieve voorstellen](./ecips.webp)

## Vind wallets, exchanges en mensen

De site heeft pagina's voor 578 projecten die ETC door de jaren heen hebben ondersteund. De [wallets](/wallets/), [exchanges](/exchanges/) en [apps](/apps/) die nog actief zijn, staan ingedeeld naar wat ze doen. De 209 die zijn gestopt of ETC hebben laten vallen, houden hun pagina onder [Buiten gebruik](/retired/), en waar de eigen site van een project is verdwenen, linken we naar een gearchiveerde kopie als die er is.

[Mensen](/people/) gaat over degenen die Ethereum Classic hebben gebouwd, gefinancierd en erover geschreven, met links naar hun werk. In de [Atlas](/atlas/) komt alles samen, een kaart waarop elke stip een pagina is en elke lijn een link tussen twee pagina's.

![De Atlas, een kaart van gekleurde stippen met clusters rond Exchanges, Wallets, Buiten gebruik, Video's en de ETC Cooperative](./atlas.webp)

## Zoeken zonder Algolia

Druk op een willekeurige pagina op `/` om de wiki, berichten, video's en het nieuws tegelijk te doorzoeken. De resultaten zijn per soort gegroepeerd, en een fork of project dat je bij naam noemt komt bovenaan. [Verkennen](/explore/) heeft dezelfde zoekfunctie met daaronder plekken om te beginnen.

![Zoekresultaten voor Thanos, met eerst de fork, dan een gebeurtenis, een persoon en een miningprogramma](./search.webp)

De oude site stuurde zoekopdrachten naar Algolia, een extern bedrijf. Dat gebruiken we niet meer. De nieuwe zoekfunctie draait op [Pagefind](https://pagefind.app/), dat bij elke publicatie een index van de site bouwt. Je browser haalt de delen van die index die hij nodig heeft van onze server en zoekt zelf, dus wat je typt gaat niet naar een ander bedrijf.

We hoeven zo ook geen zoeksleutel meer te beschermen. Die van Algolia moesten we na het [beveiligingsincident in november](/blog/2026-12-05-security-advisory-website-build-pipeline-incident/) als gekopieerd beschouwen.

## Blijf op de hoogte van het nieuws

[Nieuws](/news/) brengt onze berichten, video's, clientreleases en persaandacht op één plek samen. Wil je het volgen zonder langs te komen, abonneer je dan op een van de [feeds](/feeds/).

## Talen, privacy en gegevens

De site is er in 17 talen, en in een licht en een donker thema. De meeste vertalingen zijn door een machine gemaakt, en een pagina zonder vertaling verschijnt in het Engels. Leest iets in jouw taal niet lekker, stuur dan een correctie.

We plaatsen geen cookies en gebruiken geen trackingscripts of advertenties. De lettertypen komen van onze eigen server, en een videospeler laadt pas als je op afspelen drukt. De details staan op de pagina [Juridisch](/legal/).

Ontwikkelaars en AI-agents kunnen `.md` achter het adres van een bericht of wikipagina zetten om die als Markdown te krijgen. [llms.txt](/llms.txt) somt op wat hier staat, en alle links tussen pagina's zijn in één bestand te downloaden via [graph.json](/graph.json).

## Help ons de site te verbeteren

Niemand is eigenaar van Ethereum Classic, en iedereen kan deze site aanpassen. Berichten en wikipagina's hebben een potlood om ze te bewerken en een vlag om een probleem te melden. De code en alle inhoud staan [op GitHub](https://github.com/ethereumclassic/ethereumclassic-org-website).

Werk je met een AI-agent, dan kan die ook pull requests openen. In de komende weken publiceren we instructies voor agents over hoe je een pagina toevoegt of corrigeert, de wijziging controleert en ter beoordeling instuurt.

Ontbreekt je project, of hebben we er iets over fout, laat het ons dan weten.

## Gelukkig nieuwjaar

Ethereum Classic begint 2027 met twee upgrades op komst, vijf clients om ze te draaien en een nieuw thuis op het web. We zien het zonnig in.

Gelukkig nieuwjaar, en voorwaarts! 🐐
