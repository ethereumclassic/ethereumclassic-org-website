---
summary: Ein Plädoyer dafür, warum Proof of Stake keine geeignete Lösung für Blockchains ist, die gewaltigen Wandel bringen wollen, und warum Proof of Work der einzige bekannte Konsensmechanismus ist, der das kann.
aliases: ["Warum Classic: Proof of Work"]
translation: machine
---

## Kernpunkte

- Ethereum Classic hat sich im Streben nach _Dezentralisierungs-Maximalismus_ verpflichtet, auf unbestimmte Zeit bei Proof of Work zu bleiben.
- Proof of Work ist ein bewährter Konsensmechanismus und der einzige, von dem bekannt ist, dass er _Zensurresistenz von souveräner Güte_ bietet.
- Proof of Stake bringt bekannte Kompromisse bei der Sicherheit mit sich, darunter zusätzliche Komplexität, 33-%-Angriffe, Anfälligkeit für Finanzmanipulation, zentralisierte Verwahrung beim Staking, das Wettrüsten um die APR, Nothing at Stake, den Wegfall von Kontrollmechanismen und das Prinzip, dass die Reichen reicher werden.
- Offen gesagt ist die Entscheidung für Proof of Stake wahrscheinlich eher finanziell motiviert als durch die angeführte Sorge um die Umwelt.

## Einführung

Technisch ist einer der größten Unterschiede zwischen Ethereum Classic und seinem Geschwister Ethereum™, dass ETC sich verpflichtet hat, bei Proof of Work zu bleiben. Manche nehmen vielleicht an, das liege an fehlender Entwicklung, fehlendem Ehrgeiz oder fehlender Fähigkeit, zu einem „fortschrittlicheren“ Proof-of-Stake-System zu wechseln. Dieser Abschnitt will diesen Mythos ausräumen und erklärt die Gründe hinter der sehr bewussten Entscheidung von Ethereum Classic, im Namen von Dezentralisierung und Sicherheit bei Proof of Work zu bleiben.

## Der Motor der Zukunft

Der Konsensmechanismus einer Blockchain ist ihr Motor. Er ist das wichtigste Stück technischer Infrastruktur, von dem alle Sicherheit, aller Wert und aller Nutzen abhängen. Wie bei einem Motor gilt: Funktioniert er nicht mehr richtig, werden alle anderen Systeme, die auf ihn angewiesen sind, nutzlos oder, schlimmer noch, zur Gefahr für ihre Nutzer.

Wie bei Automotoren stehen Blockchain-Architekten beim Entwurf eines Protokolls verschiedene Arten von Konsensmechanismen zur Wahl. Welchen sie wählen, verrät viel darüber, welche Eigenschaften im Abwägen des [Blockchain-Trilemmas](/why-decentralism/#the-blockchain-trilemma) Vorrang haben. Weil der Konsensmechanismus einer Chain so wichtig ist, sollte er bei Systemen von _souveräner Güte_ das Allerletzte sein, das bei Designvorgaben und Sicherheitskompromissen zur Disposition steht.

Die erste populäre Blockchain, Bitcoin, nutzt Proof of Work, einen vergleichsweise einfachen, bewährten Konsensmechanismus, der im Kern Strom in Sicherheit umwandelt. Der Einsatz von Proof of Work als Konsensmechanismus für die Ausführung einer Blockchain war der krönende Schlussstein im genialen Design von Bitcoin. Er löste das [Problem der byzantinischen Generäle](https://en.wikipedia.org/wiki/Byzantine_fault) und bot damit eine dezentrale Lösung gegen Double Spending, eine Entdeckung, die Blockchain-Technologie, wie wir sie kennen, erst möglich machte.

Proof of Work ist aus spieltheoretisch-ökonomischer Sicht empirisch wie theoretisch sicher, und Chains, die es nutzen, laufen seit über einem Jahrzehnt zuverlässig. Mit genug Hashrate haben sich PoW-Chains selbst gegenüber mächtigen Nationalstaaten als unaufhaltsam erwiesen. Derzeit kann keine Partei auf dem Planeten auf herkömmlichem Weg den Strom und die Hardware aufbringen, die für einen anhaltenden Angriff auf den Konsensmechanismus von Bitcoin nötig wären, und das macht Bitcoin souverän.

Proof of Work soll nicht zu 100 % „perfekt“ sein, und wie alle Systeme bietet es nur bestimmte Garantien. Am bekanntesten ist, dass Proof-of-Work-Chains *51-%-Angriffen* ausgesetzt sind. Ethereum Classic ist ihnen mehrfach zum Opfer gefallen und besteht trotzdem fort. In PoW-Systemen sind 51-%-Angriffe ein Merkmal, kein Fehler. Sie hinzunehmen ist der Preis für objektive, von Computern prüfbare Regeln darüber, welche Version einer Chain als „richtig“ gilt, nämlich die, zu der die meiste Hashrate beigetragen wurde, egal von wem.

Da kommt einem die zeitlose Weisheit _never change a running system_ in den Sinn, und es muss einen wirklich wichtigen Grund geben, diesen Zustand zu ändern.

## Kompromittierter Konsens

Eine Alternative zu Proof of Work, die populär wurde, ist Proof of Stake. Für viele Blockchain-Projekte der zweiten Generation wurde es zu einer „Pflichtfunktion“. Statt Strom in Hashrate und Sicherheit umzuwandeln, wird Proof of Stake als „virtuelles Mining“ beschrieben. Staker binden Kapital und erhalten dafür das Recht, Blöcke zu erzeugen und eine Blockbelohnung einzustreichen.

Die wichtigste Rechtfertigung für PoS ist der Umweltschutz. Man hoffte, PoS könne dieselben oder bessere Sicherheitsgarantien bieten als PoW, ohne große Mengen Energie zu verbrauchen.

Schon die Idee, Proof of Stake könne nicht nur dieselben, sondern _bessere_ Sicherheitsgarantien bieten als Proof of Work, bei nicht nur demselben, sondern _geringerem_ Energieaufwand, hätte bei allen die Alarmglocken schrillen lassen müssen, die wissen, dass _es nichts umsonst gibt_. Doch viele konnten diese grundlegende Wahrheit wegwischen, denn die fachübergreifenden Verrenkungen verschiedener Proof-of-Stake-Systeme erzeugten eine Art technischen [Gish Gallop](https://en.wikipedia.org/wiki/Gish_gallop). Korrektur auf Korrektur machte PoS-Protokolle zu immer komplexeren und undurchsichtigeren beweglichen Zielen, die sich kaum noch durchschauen ließen, und der Mythos vom _Gratis-Mittagessen_ wurde mit eingeschmuggelt.

Nichts verkörpert die subtile und heimtückische Natur der Zentralisierung so sehr wie der Mythos Proof of Stake. Oberflächlich ist er ein edler Versuch, die schlimmsten Seiten der Blockchain-Technologie zu beheben und sie mit einer nachhaltigen Zukunft vereinbar zu machen. Bei genauerem Hinsehen opfert diese gefährliche Idee jedoch die befreiendsten Eigenschaften der Technologie für weniger edle Ziele.

In Wirklichkeit droht die Beliebtheit von Proof of Stake nicht nur Zeit und Ressourcen zu verschwenden. Setzt es sich unwidersprochen durch, könnte Proof of Stake die Zukunft auf vereinnahmte Systeme festlegen, die sich als neutral ausgeben, in denen Entwicklungen in der Kryptowelt nicht dem menschlichen Gedeihen dienen, sondern der stetig wachsenden Macht einer Ultra-Elite, auf Kosten eines offenen Nutzens für alle.

Kurz gesagt ist Proof of Work ein solider, kampferprobter Konsensmechanismus, der die entscheidenden Eigenschaften, aus denen Nutzen und Wertversprechen einer Blockchain entstehen, zu Recht an die erste Stelle setzt. Proof of Stake opfert diese Elemente dagegen zugunsten nicht entscheidender Nebenziele wie der Senkung von CO2-Emissionen oder, ehrlicher gesagt, maximaler Erträge für große Wale.

## Sicherheitskompromisse

Die Behauptung „Proof of Stake ist sicherer als Proof of Work“ ist [nicht einmal falsch](https://en.wikipedia.org/wiki/Not_even_wrong), wegen der Feinheiten in der Definition von „sicher“ und der Frage, wie man das mit der Vielzahl von Proof-of-Stake-Systemen mit ihren eigenen ökonomischen, sozialen und technischen Kompromissen in Einklang bringt.

Eine Google-Tabelle lässt sich nicht per 51-%-Angriff angreifen, aber ist sie deshalb „sicherer“ als Bitcoin? Die Antwort lautet: „Es kommt darauf an, was Sie mit _sicher_ meinen.“ Bei Blockchain-Systemen hängt es, wie [erläutert](/why-decentralism/), davon ab, ob ein robustes, dezentrales, erlaubnisfreies System gebraucht wird, das die Zeit überdauert und _Zensurresistenz von souveräner Güte_ erreicht. Für _diese_ Art von Sicherheit ist eine Google-Tabelle weit, weit _weniger_ „sicher“ als Bitcoin, denn eine einzige Partei, Google, kann sie mühelos übernehmen.

In diesem Sinne ähnelt Proof of Stake stark einer Google-Tabelle. Weil die Sicherheitsgarantien unklar und schwer messbar sind, können selbst technisch sehr versierte Nutzer nicht hinter die Marketingversprechen vieler PoS-Projekte blicken. Dadurch bleiben das wahre Wesen dieser Systeme und ihre möglichen Ausfallarten verschleiert, verglichen mit den ausdrücklichen, gut verstandenen und weniger komplizierten Garantien von Proof-of-Work-Systemen.

Da jedes PoS-System seine eigenen Schwächen hat, ist es nicht praktikabel, sie einzeln zu bewerten. Einige allgemeine Probleme gelten jedoch im Vergleich zu Proof of Work mehr oder weniger für alle Proof-of-Stake-Systeme. Sie werden unten betrachtet, um zu zeigen, dass Chains stillschweigend Sicherheitskompromisse eingehen, wenn sie sich für PoS statt PoW entscheiden.

### Selbstbezogene Sicherheit

Proof of Work ist einzigartig, weil es die Lücke zwischen der „realen Welt“ und der „digitalen Welt“ objektiv über die gemeinsame Sprache der Rechenzyklen überbrückt, die sich, in Hashrate übersetzt, von Software vertrauenslos prüfen lassen. Blockchains mit Proof of Work stützen sich auf unfälschbare Messungen von außerhalb ihres Systems, um Konsens über ihren inneren Zustand zu erreichen. Sie wandeln Energie auf die direkteste und effizienteste Weise in Sicherheit um und überlassen die Erzeugung dieser Messungen der Außenwelt.

Proof of Work gleicht stark einem Verbrennungsmotor, der Energie verbraucht und sie in wertvolle Arbeit in Form von Sicherheit für die Chain umwandelt, ehrliches Mining belohnt und dafür sorgt, dass 51-%-Angriffe teuer sind.

![Der Motor Proof of Work](./engine.jpg)

Statt Sicherheit von außerhalb ihres Systems zu beziehen, sichern sich Proof-of-Stake-Blockchains über einen Bezug auf ihren eigenen Zustand. Damit übernehmen diese Protokolle zusätzliche Aufgaben, Komplexität und Angriffsfläche, die gefährden können, wie diese Sicherheit entsteht.

Diese selbstbezogene Sicherheit lässt sich als eine Art Perpetuum mobile beschreiben, das die Gesetze der Thermodynamik bricht. Oberflächlich mag der Schleier der Komplexität Beobachter glauben lassen, es könne sich lange selbst erhalten. In Wirklichkeit sorgt eine unbemerkte Einschränkung dafür, dass es in nicht allzu ferner Zukunft zum Stillstand kommen muss.

![Das Perpetuum mobile Proof of Stake](./overbalance.jpg)

### Komplexität und Angriffsfläche

Wie bei allen Softwaresystemen schafft zusätzliche Komplexität eine größere Angriffsfläche, die böswillige Akteure ausnutzen können, mit womöglich katastrophalen Folgen. Bei Blockchains, die ökonomische Systeme und Softwaresysteme zugleich sind, verschärft sich dieses Problem, und viele der Angriffsmöglichkeiten, die in solchen Systemen schlummern, zeigen sich womöglich erst, wenn ein bedeutender wirtschaftlicher Wert auf dem Spiel steht.

Subtile spieltheoretische Fehler und Lücken in Blockchains sind äußerst schwer, manchmal gar nicht zu erkennen, zu testen und vor dem Produktivstart zu beseitigen. Ein wichtiger Schutz ist das solide technische Prinzip [Keep It Simple, Stupid](https://en.wikipedia.org/wiki/KISS_principle). Proof-of-Stake-Projekte geben diesen Ansatz auf, wenn sie die schlichte Eleganz von Proof of Work ablehnen und komplexere, leichter angreifbare Alternativen wählen, die dem Netzwerk kaum oder gar keinen praktischen Nutzen bringen.

### Ungleichgewicht der Macht

Wie [weiter oben erläutert](/why-decentralism/#balancing-power), nimmt man einer Blockchain eine wichtige regulierende Kraft gegen Vereinnahmung, wenn man die Miner aus ihrem sozioökonomischen Modell entfernt. Diese Kraft hält andere Parteien ehrlich, weil Miner schlechte Entscheidungen durch die gezielte Wahl der Chain, die sie minen, mit einem Veto belegen können. Auf Proof-of-Stake-Chains sind Investoren und „Miner“ (Staker) dieselbe Gruppe. Jeder Machtmissbrauch dieser Gruppe bleibt daher weitgehend unkontrolliert, und die Chain neigt dazu, so zu forken, dass diese Gruppe auf Kosten anderer profitiert, etwa durch höhere Staking-Belohnungen.

### Geld ist nicht Macht

Die eigentliche Quelle der Sicherheit in Proof-of-Work-Netzwerken ist eine Kombination aus Strom und der Verteilung der Hardwareproduktion. Beides ist geografisch verteilt, und neue Anbieter können organisch entstehen. Für große Proof-of-Work-Netzwerke wie Bitcoin übersteigen die Ressourcen für einen Angriff die Mittel jeder irdischen Organisation, auch von Nationalstaaten, die entweder nicht genug bezahlbaren Strom übrig haben oder sich die nötige Hardware für einen Angriff nicht beschaffen können.

Deshalb ist der hohe Energieverbrauch von Proof-of-Work-Netzwerken keine „Verschwendung“. Er ist es vielmehr, der das Netzwerk vor Angriffen schützt, indem er sie unerschwinglich teuer und logistisch unpraktikabel macht. Vor allem sind Stromquellen weltweit verteilt und lassen sich, anders als finanzielle Mittel, nicht leicht transportieren und in einer Welt konkurrierender Nationalstaaten, die geografische Grenzen beanspruchen, unmöglich zentralisieren.

Proof-of-Stake-Chains sind dank moderner Finanzwaffen und weil der Wert des Netzwerks über das Staking direkt an die Sicherheit gebunden ist, einer ganzen Reihe ökonomischer Angriffe ausgesetzt. Anders als Mining-Hardware und Strom lässt sich Kapital in Fiatsystemen aus dem Nichts drucken, und Mittel lassen sich auf Knopfdruck aus der ganzen Welt zusammenziehen. Die ökonomischen Hebel von Zentralbanken und anderen Organisationen, die sich von Blockchain-Technologie bedroht fühlen könnten, sind gewaltig und ausgefeilt. Der Wert aller Proof-of-Stake-Netzwerke zusammen ist ein winziger Tropfen im Vergleich zur Gesamtwirtschaft, in der riesige Mengen liquiden Kapitals bereitstehen, die ein einziges Unternehmen mit einer Rechnung offen leihen, hebeln und einsetzen kann.

Moderne Finanzinstitute, die sich von Blockchain-Technologie bedroht fühlen, werden gegen Proof of Stake mit Sicherheit einen Wirtschaftskrieg führen. Sie können nicht nur den Preis beeinflussen, sondern damit womöglich das ganze System zum Erliegen bringen. Über Derivatemärkte und Preismanipulation können Angreifer Stimmrechte im Netzwerk aufkaufen und durch Staking-Angriffe die Konsensfindung behindern oder zerstören.

### Ausdünnung der Miner gegen das Reich-wird-reicher-Prinzip

In Proof-of-Work-Systemen müssen Miner neben den laufenden Stromkosten ihre Hardware ständig erneuern und zusätzliche Mittel aufwenden, um wettbewerbsfähig zu bleiben. Dadurch ändert sich der Kreis derer, die gewinnbringend minen können, ständig. Wer schlecht mint, verliert irgendwann seine Lebensgrundlage, weil andere Miner ihn im Wettbewerb verdrängen.

Das ist gut für die Dezentralisierung. Ein sich ständig wandelnder Kreis von Minern bedeutet, dass kein einzelner Miner längere Zeit einen nennenswerten Teil eines Netzwerks halten kann, es sei denn, er handelt aktiv im besten Interesse des Netzwerks, indem er immer mehr Hashrate liefert. Dafür müssen Miner in Forschung und Entwicklung, Infrastruktur und den Ausbau ihres Betriebs investieren und dabei aufmerksam verfolgen, was auf der sozialen Ebene geschieht, und entscheiden, wie sie Macht ausbalancieren und welche Forks sie minen.

Diese lebenswichtige und vielseitige Rolle wird Proof-of-Stake-Systemen herausoperiert. An die Stelle dieses ständigen Ringens tritt die vergleichsweise statische Verteilung dessen, wie viel Stake ein Staker hat, und durch Investitionen in Innovation oder andere externe Effekte ist wenig zu gewinnen. Wie viel ein Staker gewinnt oder verliert, liegt ganz in seiner Hand, und indem er nichts tut, kann er seinen Bestand laufend vergrößern, ohne Gefahr, im Wettbewerb verdrängt zu werden.

Dazu kommt, dass in Proof-of-Stake-Systemen wegen Skaleneffekten, Gasgebühren und dem Anteil der Mittel, die gestakt werden müssen, im Verhältnis zu den Mitteln für die laufenden Lebenshaltungskosten, _die Reichen schneller reicher werden_. Das zentralisiert die Verteilung des Werts eines Netzwerks mit der Zeit bei den reichsten Stakern.

Ohne eine Ausdünnung, die diesen Trend korrigiert, führt die fehlende Fluktuation im Staking-Ökosystem dazu, dass ein Machtblock von Mega-Walen einen immer größeren Anteil aller Proof-of-Stake-Netzwerke anhäuft. Sie werden immer anfälliger für eine Übernahme, während sich der Nakamoto-Koeffizient der 0 nähert. Nichts spricht dagegen, dass rentensuchende Staking-Dynastien über Generationen fortbestehen, weil große Staker ihre immer prall gefüllteren Taschen an die nächste Generation weitergeben. Es ist also nur eine Frage der Zeit, bis Proof-of-Stake-Netzwerke ausdrücklich vereinnahmt werden, weil der Wert im Netzwerk und die Macht, über siegreiche Forks zu entscheiden, nach oben wandern.

### Nicht erlaubnisfrei

Erlaubnisfreiheit ist, wenig überraschend, die Eigenschaft, dass neue Nutzer einem System beitreten können, ohne dass jemand, der schon darin ist, es erlauben muss. Bei sonst gleichen Bedingungen können erlaubnisfreie Systeme mit der Zeit dezentraler sein als zugangsbeschränkte, denn sie stehen neuen Teilnehmern unterschiedslos offen.

Mining und damit Proof of Work ist erlaubnisfrei, denn jeder (und alles) kann Hashrate zum Netzwerk beisteuern und hat entsprechend seiner Hashrate die gleiche Chance, einen Block zu minen. Jeder Hash ist wie ein Lotterielos, und je mehr Lose man kauft, desto höher die Chance, einen Block zu finden und die süße, süße Blockbelohnung einzustreichen.

Weil es keine Türsteher gibt, _kann_ es Proof-of-Work-Konsensmechanismen egal sein, _wie_ Hashrate entsteht oder _wer_ sie beisteuert. Das ist unverzichtbar, wenn eine Chain neutral und unvereinnahmt bleiben soll. Gäbe es Türsteher, könnten sie Arbeit je nach Identität oder Ort eines Beitragenden ablehnen, ihn aussperren und so das Netzwerk zentralisieren und vereinnahmen.

Proof-of-Stake-Systeme sind _nicht_ erlaubnisfrei. Die Währung, die man zum Handeln und Staken braucht, kann man nur bekommen, indem man sie von jemandem _kauft_, der sie schon hat. Man braucht also die _Erlaubnis_ von jemandem im Netzwerk, um das Netzwerk zu nutzen, und die bisherigen Halter sind die Türsteher.

In gewissem Sinne sind alle Proof-of-Stake-Netzwerke schon _weich vereinnahmt_. Die Halter von PoS-Coins könnten gemeinsam beschließen (oder dazu gezwungen werden), nicht mehr mit Nutzern einer bestimmten Gruppe oder eines bestimmten Rechtsraums zu handeln, und diese Nutzer hätten keine Möglichkeit, im Netzwerk Transaktionen auszuführen, egal welchen Preis sie zu zahlen bereit wären.

Nehmen wir eine Person aus einem weniger entwickelten oder abgeschotteten Land, die kaum oder gar nicht in Dollar handeln kann. Ohne Zugang zum Bankensystem und damit zu Börsen und ohne jemanden in der Nähe, der bereit wäre, ein OTC-Geschäft in bar zu machen, kann sie Proof-of-Work-Währungen immer bekommen, indem sie einfach Hardware kauft und sie mint. Von Proof-of-Stake-Blockchains bleibt dieselbe Person ausgesperrt, was diese Netzwerke weniger zugänglich, weniger nützlich und weniger wertvoll macht.

### Zentralisierung des Stakings auf Börsen

Die hohe technische Hürde und die _Angst, etwas falsch zu machen_, wenn man einen Node betreibt und von Hand stakt, machen das für die große Mehrheit der Gelegenheitshalter in der Kryptowelt unerreichbar. Fast alle werden daher wohl Dienste Dritter nutzen, meist Börsen, um zu staken.

Staking auf Börsen ist aus Sicht der Nutzerfreundlichkeit klar besser. Es hat den zusätzlichen Vorteil, dass Nutzer ihre Mittel sofort und ohne Strafe aus dem Staking lösen können, denn große Liquiditätsreserven erlauben es Börsen, die Sperrfrist der meisten Proof-of-Stake-Chains im Namen der Nutzer zu überbrücken.

Das Ergebnis ist, dass bei den meisten Proof-of-Stake-Blockchains Börsen den Großteil des Stakings abwickeln werden und es wahrscheinlich schon tun. Das untergräbt die Illusion der Dezentralisierung in diesen Projekten erheblich und macht die Vereinnahmung der Chain weit wahrscheinlicher.

Zur Veranschaulichung dieses plausible Szenario:

Läuft auf einer großen Proof-of-Stake-Chain eine „unerwünschte“ Anwendung, könnte eine Regierung oder ein mächtiger multinationaler Akteur alle Börsen in ihrem Machtbereich zwingen, gleichzeitig die Mittel auf dieser Chain einzufrieren. Halten sie zusammen einen bestimmten Schwellenwert der gestakten Assets, könnte dieser Anteil am Stake genutzt werden, um das Netzwerk anzuhalten oder künftige Hard Forks durchzusetzen, die Chain in Geiselhaft zu nehmen und beliebige Anwendungen zu zensieren.

Bei Proof of Work ist diese Art Angriff dank der Trennung der Zuständigkeiten und der geografisch verteilten Stromquellen unmöglich.

### Das Wettrüsten um die APR

Proof-of-Stake-Chains konkurrieren um liquides Staking-Kapital, das, anders als an bestimmte Algorithmen gebundene Mining-Hardware, über den Handel an offenen Märkten frei zwischen _allen_ PoS-Chains wandern kann. Mit der Zeit geraten daher alle Proof-of-Stake-Chains unter Druck, die Staking-Belohnungen und damit die Inflationsraten zu erhöhen, um genug Staker auf ihre Chain zu locken. Ein „Wettlauf nach unten“ wird daher wahrscheinlich alle Proof-of-Stake-Chains erfassen, die in ein immer weiter eskalierendes _Wettrüsten um die APR_ eintreten.

Bietet etwa Chain A eine Staking-Belohnung von 12 %, warum sollten Staker die 3 % von Chain B wählen, wenn sie einfach A staken und die Belohnungen in B tauschen könnten und so am Ende mehr B hätten als durch direktes Staking von B? Das zwingt Chain B, ihre Belohnung zu erhöhen, was wiederum A dazu bringt, dasselbe zu tun, und so weiter.

Diese Lage ist eine großartige Nachricht für große Staker, aber schrecklich für Nutzer, die einen größeren Teil ihrer Mittel nicht staken, um das Netzwerk zu nutzen, und die dafür, dass sie nicht staken, mit horrenden Abgaben belegt werden. Wie sich das langfristig auswirkt, lässt sich nicht wissen, doch es droht Nutzen und Wert aller PoS-Netzwerke zu beschädigen und eine Todesspirale immer stärkerer Geldentwertung auszulösen.

### 33-%-Angriffe

Proof-of-Stake-Chains lassen sich dauerhaft stören, wenn ein Angreifer 33 % der gestakten Assets erwirbt, zwangsläufig weniger als 33 % aller Coins.

> Wenn also beim durchschnittlichen PoS-Protokoll mehr als 70 % der Token gestakt sind, müsste man für einen Angriff ~25 % aller ausstehenden Token des Protokolls erwerben. Zwar ist jedes PoS anders, doch 33 % reichen im Allgemeinen nur aus, um die Chain anzuhalten, sodass sie keinen Konsens erreichen und keine neuen Blöcke erzeugen kann, nicht aber, um tatsächlich einen Double Spend durchzuführen. Dafür bräuchte man satte 66 %.
>
> - [Viktor Bunin](https://viktorbunin.medium.com/proof-of-stakes-security-model-is-being-dramatically-misunderstood-4ed7b19ca419)

Manche argumentieren, es gebe keinen _direkten_ ökonomischen Anreiz für einen solchen Angriff, weil der Angreifer riskiert, seine eigenen Bestände zu entwerten. Das mag stimmen, ist aber zugleich ein Eingeständnis, dass Proof-of-Stake-Chains durch _indirekte_ ökonomische Anreize wie Leerverkäufe für einen Stillstand durch 33 % anfällig sind. Wichtiger noch, PoS-Chains sind für 33-%-Angriffe von Akteuren wie Nationalstaaten anfällig, bei denen finanzielle Anreize nicht die Hauptmotivation sind. Das deutet darauf hin, dass _Zensurresistenz von souveräner Güte_ dort kein Anliegen ist.

### Dauerhafte totale Niederlage

Der _33-%-Angriff_ bei Proof of Stake ist ein weit größeres Problem als der _51-%-Angriff_ bei Proof of Work. Letzterer ist nicht dauerhaft, weil er laufende externe Stromkosten verursacht, die ihn über längere Zeit unpraktikabel teuer machen. Außerdem lohnen sich 51-%-Angriffe weniger, weil sie Vorabkosten haben und, anders als 33-%-Angriffe, nicht garantiert erfolgreich sind, geschweige denn, dass man die Kosten für ihre Fortsetzung vorstrecken möchte.

51-%-Angriffe in Proof-of-Work-Systemen können Schaden anrichten, treffen aber direkt nur jene, die Double Spends ausgesetzt sind, meist Börsen, nicht langfristige Halter, die selten Transaktionen ausführen. 33-%-Angriffe dagegen können PoS-Netzwerke dauerhaft anhalten.

Hat ein Angreifer auf PoS-Chains einen bestimmten Schwellenwert an Stake erreicht, kann sich die Chain nie wieder erholen. Da der Angreifer keine externen Ressourcen aufwenden muss, lässt er sich nicht verdrängen. Die einzige Lösung für diesen Zustand ist eine Hard Fork, die den Angreifer ausschließt. Das bricht _Code is Law_, macht den Sinn einer Blockchain zunichte, fügt Subjektivität hinzu und zentralisiert die Chain weiter.

### Nothing at Stake

Kommt es bei Proof of Work zu einem Fork, müssen Miner entscheiden, welche Seite sie minen, denn das Erzeugen von Blöcken verursacht externe Stromkosten. Minen sie den „falschen“ Fork, wird ihre Belohnung wertlos und sie haben den Strom fürs Minen verschwendet. Sie müssen also klug wählen, denn die _Stromkosten_ stehen auf dem Spiel.

Kommt es dagegen bei Proof of Stake zu einem Fork, werden die gestakten Mittel, die Teil des inneren Systemzustands sind, über den Fork aufgeteilt und verdoppelt. Staker haben auf beiden Seiten eines Forks gleiche Assets und haben einen Anreiz, beide Seiten zu validieren, weil sie nicht wissen, welche sich durchsetzt. Das ist als [Nothing-at-Stake-Problem](https://medium.com/coinmonks/understanding-proof-of-stake-the-nothing-at-stake-theory-1f0d71bc027) bekannt. Es dürfte Forks fördern, weil es billiger und weniger riskant wird zu forken, erleichtert Angriffe auf Chains durch Fork-Tricksereien und erschwert die Einigung darauf, welche Seite einer Spaltung die „wahre“ ist.

Oft wird behauptet, das Konzept des _Slashings_ löse das Nothing-at-Stake-Problem. Diese Technik nutzt kryptografische Beweise, um Staker zu bestrafen, die die „falsche“ Seite einer Spaltung validieren. Das ist schön und gut, doch Slashing funktioniert nur, wenn auf den Forks Protokolle laufen, die die Beweise der jeweils anderen Seite prüfen können.

Ein Angreifer könnte eine umstrittene Hard Fork vorantreiben, die die Slashing-Beweise des Forks auf der alten Version der Chain absichtlich ungültig macht, wahlweise auch umgekehrt, und so das Nothing-at-Stake-Problem wieder einführen. Zugleich würde er Validatoren ermutigen, beide Chains zu validieren, Chaos stiften und den Wert des Netzwerks aufspalten.

Anders als bei einem böswilligen Proof-of-Work-Fork, bei dem Miner beim Minen des neuen Forks Strom verschwenden würden, können Validatoren auf einem solchen neuen Proof-of-Stake-Fork ihn nicht nur genauso gut validieren, da nichts auf dem Spiel steht. Sie haben sogar einen Anreiz dazu, denn er könnte sich durchaus als siegreiche Chain erweisen, als die einzige Seite, die künftig Wert hat.

### Gestörte Streitbeilegung

Nimmt man dagegen an, dass beide Seiten einer Spaltung die Slashing-Beweise der jeweils anderen _anerkennen_, hat die Chain ein anderes Problem, nämlich die Beilegung berechtigter Meinungsverschiedenheiten, die in Proof-of-Work-Netzwerken zu einem Chain Split führen würden.

Ethereum Classic selbst ist ein hervorragendes Beispiel für den „ultimativen Mechanismus zur Streitbeilegung“ von Proof-of-Work-Chains, wie ihn niemand besser erklärt als die [Website Ethereum.org](https://ethereum.org/en/governance/#dao-fork).

Je nach Umsetzung im Protokoll verschiebt Proof of Stake die Dynamik von Hard Forks im Allgemeinen zugunsten der Mehrheit der Staker und zulasten der Unterlegenen. In vielen Fällen zerstört es die Chain der Unterlegenen einfach und zwingt sie, auf ein neues Protokoll zu forken, wenn sie mit einem umstrittenen Fork nicht einverstanden sind.

Anders als bei Proof of Work, wo die klassische Chain den Vorteil hat, den Status quo zu bewahren, und Miner aktiv auf einen neuen Fork wechseln müssen, ist bei Proof-of-Stake-Chains die Mehrheit der Forkenden im Vorteil. Die alte Seite eines umstrittenen Forks muss eigene defensive Hard Forks umsetzen, um nicht von der Mehrheit geslasht zu werden. Neue Forks können wählen, ob sie Validatoren auf der alten Chain slashen oder nicht, die Bestrafung der Nachzügler so optimieren, dass sie das gewünschte Ergebnis erreichen, und die Ökonomie einer Entscheidung über eine Hard Fork manipulieren.

_Hinweis: Die folgenden drei Kritikpunkte an Proof of Stake stammen von [etherplan.com](https://etherplan.com/2019/10/07/why-proof-of-stake-is-less-secure-than-proof-of-work/9077/)_

### Subjektive Wahl des Forks

Die Fork-Wahl ist die Entscheidungsregel, die Netzwerkteilnehmer anwenden müssen, wenn ihnen mehr als eine Chain begegnet, weil sie sich gespalten hat, weil sie zum ersten Mal beitreten oder weil sie das Netzwerk verlassen und wieder beitreten. Als externes physisches Signal ermöglicht PoW eine klare, objektive Fork-Wahl in Form der „längsten Proof-of-Work-Chain“. Sie ist objektiv, weil sich die längste Chain nur mit der Rechenleistung des gesamten Netzwerks herstellen lässt.

Da PoS-Systeme keine solche objektive Größe haben, um die richtige Chain zu bestimmen, müssen die Teilnehmer subjektiv entscheiden. Sie müssen sich also außerhalb der Chain bei Block-Explorern, Entwicklern, Minern oder anderen Quellen erkundigen, um entscheiden zu können, welcher Chain sie folgen. Das gilt im Fall von Spaltungen für teilnehmende Nodes im Netzwerk, für Neueinsteiger und für Nodes, die das Netzwerk verlassen und wieder beitreten.

### Unfälschbare Kostspieligkeit

Eine der grundlegenden physischen Eigenschaften soliden Geldes ist, dass es sehr teuer herzustellen ist, damit es sich nicht fälschen lässt. PoW verleiht den Token diese Kostspieligkeit, denn Miner tragen enorme Kosten für Rechenzentren und Strom, um Blöcke bauen zu können. Das macht PoW-Token wie $ETC und $BTC praktisch unfälschbar.

Dass die BTC oder ETC eines Halters nicht gefälscht sind, lässt sich leicht objektiv prüfen, dank einer externen objektiven Messgröße, die in jedem Blockheader steckt. Diesen Beweis gibt es in Proof-of-Stake-Systemen nicht. Weil Nodes und Staker in PoS-Systemen die Datenbank mit Konten und Guthaben mühelos schreiben können, gibt es keine objektive Kostspieligkeit, und die Echtheit von Beständen zu prüfen ist weit komplexer, fehleranfälliger und erfordert womöglich teure Hardware.

### Angehäufte Arbeit

Da Miner in PoW-Blockchains Block für Block arbeiten, ist diese Arbeit nicht nur eine Hürde für unehrliche Nodes, den aktuellen oder die neuesten Blöcke zu manipulieren, sie häuft sich auch an, während die Chain wächst. Blöcke, die tiefer in der Chain liegen, werden für Angreifer also exponentiell schwerer zu ändern oder zu fälschen. Zum Zeitpunkt des Schreibens würde es zum Beispiel 340 Tage mit 100 % der aktuellen Hashleistung des Bitcoin-Netzwerks dauern, die gesamte Chain umzukehren.

In PoS-Ledgern, die kein PoW nutzen, ist die Umkehr der gesamten Chain rechnerisch trivial und in wenigen Minuten möglich.

## Hotelhandtücher

Selbst wenn man das Umweltargument für Proof of Stake für bare Münze nimmt, ist klar, dass PoS von Chains verlangt, viele Sicherheitsgarantien zu opfern, die Proof of Work sonst bietet. Proof-of-Stake-Chains tauschen Zensurresistenz gegen das Versprechen geringeren Energieverbrauchs. Abgesehen von Marketing-Gags ergibt dieser Tausch wenig Sinn, wenn man die Verantwortung und den Nutzen von Blockchains im Vergleich zu anderen verfügbaren Technologien nüchtern bewertet. Es gibt schließlich nichts umsonst.

Nimmt man das Umweltargument jedoch _nicht_ für bare Münze, ergibt die Entscheidung für Proof of Stake allmählich Sinn. Ganz wie ein Hotel, das seine Gäste bittet, Handtücher mehrfach zu benutzen, um „den Planeten zu retten“, ist die Umweltposition von PoS praktischerweise eine, die zugleich die Halter dieser Währungen bereichert, die durch Staking ein passives Einkommen erzielen können. In ihren Augen erlaubt Staking, die Früchte desselben Dienstes zu ernten, den sonst Miner leisten würden, „virtuelles Mining“ fast ohne Kosten außer den Opportunitätskosten des gebundenen Stakes.

Ob gut gemeint oder nicht, dieser gewaltige ökonomische Anreiz erklärt, warum PoS trotz der oben betrachteten Sicherheitseinbußen unter Haltern von Kryptowährungen so beliebt wurde und viele eifrige Fürsprecher gewinnen konnte.

> Proof of Stake ist wie ein Hotel, das Sie bittet, Handtücher mehrfach zu benutzen, um den Planeten zu retten. Oberflächlich steckt eine edle Absicht dahinter, in Wirklichkeit verdient das Hotel daran und bietet Ihnen einen schlechteren Service.

Bei all den bekannten Nachteilen müssen die Projekte, die sich trotzdem für Proof of Stake entscheiden, entweder _äußerst_ besorgt über den Energieverbrauch sein oder, vielleicht glaubwürdiger, vor allem daran interessiert, dass Staking den Stakern wirtschaftlich nützt. Doch auch dieses Anliegen ist fehlgeleitet, denn ein Projekt kann nur dann langfristig Wert haben, wenn es Nutzen bietet, und den untergraben die Zentralisierung und die Kompromisse, die Proof of Stake mit sich bringt.

Halter solcher Coins glauben vielleicht, sie böten einen mit dem Mining vergleichbaren Dienst. Doch anders als beim Mining wandeln sie keine externen realen Kosten in einen Sicherheitsgewinn um. Stattdessen _schieben sie auf der Titanic die Liegestühle hin und her_, indem sie Wert von anderswo im Netzwerk zu sich selbst umverteilen und Nicht-Staker über Inflation besteuern.

Wegen der Kompromisse, die Proof-of-Stake-Systemen innewohnen, ist das jedenfalls ein weiteres Zeichen, dass _Zensurresistenz von souveräner Güte_ auf diesen Chains keine Priorität hat. Für Deployments, die mächtige Institutionen erschüttern könnten, lassen sie sich daher nicht empfehlen.
