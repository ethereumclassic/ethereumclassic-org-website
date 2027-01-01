---
title: Mit einer NeoClassic-Website ins Jahr 2027
summary: Die Website von Ethereum Classic wurde neu gebaut, mit einem frischen NeoClassic-Markenauftritt, einem Tracker für die PQAI-Upgrades, einer Zeitleiste ab Block 0, Diagrammen zurück bis 2015 und einer Seite für jeden ECIP.
imageAlt: Die neue Startseite im dunklen Design, eine gerasterte grüne Statue der Justitia mit ihrer Waage neben den Worten Code is Law
translation: machine
---

Wir haben ethereumclassic.org von Grund auf neu gebaut. Auf der neuen Startseite begrüßt Sie Justitia, und beim Scrollen kommen Sie an ihrem Sockel, ihrem Schwert, ihrer Waage und ihrer Augenbinde vorbei, je eines für ein Prinzip hinter Ethereum Classic. Darunter stehen die neuesten News, die Geschichte der Chain als Leiterplatte gezeichnet und aktuelle Zahlen aus dem Netzwerk.

Die alten Beiträge, Videos und Anleitungen sind mit umgezogen, und alte Adressen führen zu den neuen Seiten.

## Die PQAI-Upgrades verfolgen

Für 2027 sind zwei Netzwerk-Upgrades geplant. [Wasp](/wasp/) soll im ersten Quartal auf dem Mainnet kommen und lässt gewöhnliche Konten Vertragscode ausführen. [Stinger](/stinger/) ist für das zweite Quartal vorgesehen und erlaubt Konten den Wechsel zu Signaturen, die ein Quantencomputer nicht fälschen kann.

Für beide muss jeder Node aktualisiert werden, deshalb ist dieses Jahr auch eine gute Gelegenheit, den Client zu wechseln. Core-Geth läuft auf 92 % der 487 Nodes, die wir zählen, ein Fehler darin würde also den größten Teil des Netzwerks treffen. Die [PQAI-Seite](/pqai/) verfolgt den Weg zu einer gleichmäßigen Verteilung auf fünf Clients. Wählen Sie einen aus, und die Seite zeigt Ihnen die Befehle, um ihn zu installieren, zu starten und zu aktualisieren.

![Die PQAI-Seite, links der Zeitplan der Upgrades und rechts ein Diagramm, in dem der Anteil von Core-Geth an den Nodes von heute 92 % auf ein Ziel von 49 % schrumpft](./pqai.webp)

## Die Geschichte ab Block 0 lesen

Die [Zeitleiste](/timeline/) hat 235 Einträge, vom Start von Frontier im Jahr 2015 bis zu den Forks, die noch kommen. Filtern Sie nach [Forks](/timeline/?type=fork), um ein Upgrade und seine Blocknummer zu finden, oder nach Vorfällen, um über The DAO und die 51-%-Angriffe zu lesen. [Nur ETC](/timeline/?etc=1#timeline-view) lässt weg, was nach der Spaltung auf Ethereum geschah.

![Die Zeitleiste nach Forks gefiltert, beginnend mit Frontier, Ice Age, Homestead und dem DAO Fork](./timeline.webp)

## Die Zahlen der Chain prüfen

Die [Statistik](/stats/) zeigt das Netzwerk, wie es jetzt ist, mit Hashrate, Angebot, Gebühren, Nodes und dem Datum der nächsten Senkung der Belohnung. Die Daten zur Chain stammen von öffentlichen Nodes verschiedener Anbieter, und zwei von ihnen müssen übereinstimmen, bevor wir eine Zahl anzeigen.

Dazu kommen 28 [Diagramme](/stats/charts/), die zeigen, wie es dahin gekommen ist. Das Hashrate-Diagramm beginnt am 2015-07-31, dem Tag nach der Genesis, und der Sprung im Jahr 2022 sind Miner, die nach „The Merge“ von Ethereum herüberkamen.

![Das Hashrate-Diagramm von 2015 bis Ende 2026, flach bis 2022, mit Spitzen über 300 TH/s in den Jahren 2022 und 2025](./hashrate-chart.webp)

Suchen Sie auch nach „Wann ETC voraussichtlich recht behält“. Dort wird geschätzt, wann hinter Ethereum Classic mehr Gesamtarbeit stehen wird, als Ethereum hatte, als es das Mining aufgab. Die heutige Schätzung liegt im Mai 2033, und sie verschiebt sich mit der Hashrate.

## Jeden ECIP nachschlagen

Alle 99 Ethereum Classic Improvement Proposals haben hier eine Seite, mit den Menschen, die sie geschrieben haben, und den Forks, die sie umgesetzt haben. Die [Tabelle](/ecips/) lässt sich nach Status und Typ filtern, so können Sie sich die [14 endgültigen](/ecips/?status=final) ansehen oder die Entwürfe durchgehen.

![Die ECIP-Tabelle, gefiltert auf die 14 endgültigen Vorschläge](./ecips.webp)

## Wallets, Börsen und Personen finden

Die Website hat Seiten zu 578 Projekten, die ETC im Lauf der Jahre unterstützt haben. Die noch laufenden [Wallets](/wallets/), [Börsen](/exchanges/) und [Apps](/apps/) sind danach aufgelistet, was sie tun. Die 209, die geschlossen haben oder ETC nicht mehr unterstützen, behalten ihre Seiten unter [Eingestellt](/retired/), und wo die eigene Website eines Projekts verschwunden ist, verlinken wir eine archivierte Kopie, sofern es eine gibt.

[Personen](/people/) stellt diejenigen vor, die Ethereum Classic aufgebaut, finanziert und darüber geschrieben haben, mit Links zu ihrer Arbeit. Im [Atlas](/atlas/) hängt alles zusammen, einer Karte, auf der jeder Punkt eine Seite ist und jede Linie ein Link zwischen zwei Seiten.

![Der Atlas, eine Karte aus farbigen Punkten mit Häufungen rund um Börsen, Wallets, Eingestellt, Videos und die ETC Cooperative](./atlas.webp)

## Suchen ohne Algolia

Drücken Sie auf einer beliebigen Seite `/`, um Wiki, Beiträge, Videos und News auf einmal zu durchsuchen. Die Ergebnisse sind nach Art gruppiert, und ein Fork oder Projekt, das Sie beim Namen nennen, steht ganz oben. [Entdecken](/explore/) bietet dieselbe Suche und darunter Einstiegspunkte.

![Suchergebnisse für Thanos, zuerst der Fork, dann ein Ereignis, eine Person und ein Mining-Programm](./search.webp)

Die alte Website schickte Suchanfragen an Algolia, ein externes Unternehmen. Wir nutzen es nicht mehr. Die neue Suche läuft mit [Pagefind](https://pagefind.app/), das bei jeder Veröffentlichung einen Index der Website erstellt. Ihr Browser lädt die benötigten Teile dieses Index von unserem Server und sucht selbst, sodass Ihre Eingaben nicht an ein anderes Unternehmen gehen.

Außerdem müssen wir so keinen Suchschlüssel mehr schützen. Den von Algolia mussten wir nach dem [Sicherheitsvorfall im November](/blog/2026-12-05-security-advisory-website-build-pipeline-incident/) als kopiert ansehen.

## Auf dem Laufenden bleiben

[News](/news/) versammelt unsere Beiträge, Videos, Client-Releases und Presseberichte an einem Ort. Wenn Sie folgen möchten, ohne vorbeizuschauen, abonnieren Sie einen der [Feeds](/feeds/).

## Sprachen, Datenschutz und Daten

Die Website gibt es in 17 Sprachen und in hellem und dunklem Design. Die meisten Übersetzungen sind maschinell erstellt, und eine Seite ohne Übersetzung erscheint auf Englisch. Wenn sich etwas in Ihrer Sprache schlecht liest, schicken Sie uns bitte eine Korrektur.

Wir setzen keine Cookies und verwenden weder Tracking-Skripte noch Werbung. Die Schriften kommen von unserem eigenen Server, und ein Videoplayer lädt erst, wenn Sie auf Abspielen drücken. Die Einzelheiten stehen auf der Seite [Rechtliches](/legal/).

Entwickler und KI-Agenten können an die Adresse eines Beitrags oder einer Wiki-Seite `.md` anhängen, um sie als Markdown zu erhalten. [llms.txt](/llms.txt) listet auf, was es hier gibt, und alle Links zwischen den Seiten lassen sich als eine Datei unter [graph.json](/graph.json) herunterladen.

## Helfen Sie uns, sie zu verbessern

Ethereum Classic gehört niemandem, und jeder kann an dieser Website etwas ändern. Beiträge und Wiki-Seiten haben einen Stift zum Bearbeiten und eine Flagge, um ein Problem zu melden. Der Code und alle Inhalte liegen [auf GitHub](https://github.com/ethereumclassic/ethereumclassic-org-website).

Wenn Sie mit einem KI-Agenten arbeiten, kann auch er Pull Requests öffnen. In den kommenden Wochen veröffentlichen wir Anleitungen für Agenten, die beschreiben, wie man eine Seite ergänzt oder korrigiert, die Änderung prüft und zur Durchsicht einreicht.

Wenn Ihr Projekt fehlt oder wir etwas darüber falsch dargestellt haben, sagen Sie uns bitte Bescheid.

## Frohes neues Jahr

Ethereum Classic startet ins Jahr 2027 mit zwei anstehenden Upgrades, fünf Clients, die sie ausführen, und einem neuen Zuhause im Web. Wir finden, die Aussichten sind gut.

Frohes neues Jahr, und vorwärts! 🐐
