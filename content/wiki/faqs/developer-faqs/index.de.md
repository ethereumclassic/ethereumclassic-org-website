---
title: FAQ für Entwickler
summary: Häufig gestellte Fragen für alle, die zu Ethereum Classic beitragen oder Anwendungen darauf bauen möchten.
translation: machine
---

> Sie finden hier keine Antwort auf Ihre Frage? Fragen Sie auf dem [Discord](/channels/)-Server der ETC-Community. Besonders interessant ist für Sie womöglich der Kanal `#dev-general` im ETC-Discord.

Sie möchten lernen, wie man eine Anwendung oder ein Protokoll auf Ethereum Classic baut? Dann ist diese Seite für Sie.

## Welche Art von Anwendungen kann ich auf ETC bauen? {#what-can-i-build-on-etc}

Da ETC die Turing-vollständige EVM nutzt, lässt sich jede Art von Smart-Contract-System auf ETC deployen, von Multisigs über DeFi und NFTs bis zu allem, was Sie sich erträumen. Jede Anwendung, die auf Ethereum deployt werden kann, kann auch auf Ethereum Classic deployt werden.

Einige andere Chains haben in der Vergangenheit bestimmte Anwendungen und Transaktionen zensiert. Wenn Sie sicher sein wollen, dass Ihre Anwendung genau wie programmiert läuft, ohne Ausfälle, Zensur oder Eingriffe Dritter, dann denken Sie über ein Deployment auf Ethereum Classic nach!

Beispiele für Apps, die auf Ethereum Classic deployt wurden, finden Sie im Bereich [Apps](/apps/).

## Was ist beim Schreiben von Anwendungen der Unterschied zwischen ETH und ETC? {#eth-vs-etc-for-app-developers}

Beim Schreiben von Verträgen gibt es keinen Unterschied. Sie können dieselben Entwicklerwerkzeuge und dieselbe Programmiersprache (allen voran Solidity) verwenden wie bei Ethereum.

Der wichtigste Unterschied zu Ethereum ist, dass ETC ein anderes App-Ökosystem hat. Die bereits deployten Verträge, mit denen Sie direkt interagieren können, sind also andere. Wenn Sie ein bestehendes Asset auf Ethereum einbinden müssen, können Sie ein Wrapped Asset oder [Cross-Chain-Bridges](/apps/) nutzen oder sogar überlegen, eigene Versionen dieser Assets zu deployen.

## Wie entwickle ich Anwendungen für Ethereum Classic? {#how-to-develop-apps}

Sehen Sie sich den Bereich [Entwicklungsleitfäden](/development-guides/) an, außerdem den Bereich [Entwicklung](/development/) mit Tutorials und Werkzeugen, die Ihnen beim Deployment auf Classic helfen.

## Wie deploye ich auf die Ethereum-Classic-Blockchain? {#how-to-deploy-to-etc}

Besorgen Sie sich zuerst etwas ETC, um das Gas für das Deployment Ihres Vertrags zu bezahlen. Achten Sie dann darauf, dass Sie in das Ethereum-Classic-Netzwerk (Chain-ID 61) deployen und nicht in das Ethereum-Netzwerk (Chain-ID 1).

::see-also{ids="mainnet"}

## Gibt es öffentliche RPC-Endpunkte, über die ich auf ETC deployen kann? {#are-there-public-rpc-endpoints}

Ja. Wenn Sie keinen eigenen Ethereum-Classic-Node betreiben, synchronisieren und warten möchten, stehen etliche öffentliche Endpunkte zur Verfügung, die kostenlos nutzbar sind.

Sehen Sie sich den Bereich [RPC-Endpunkte](/rpc-endpoints/) an, ebenso [ChainList.org](https://chainlist.org/chain/61).

## Kann ich eine Förderung bekommen, um auf Ethereum Classic zu bauen? {#can-i-get-funding}

Es gab mehrere Programme, die die Entwicklung auf ETC fördern. Eines davon ist die [ETC Grants DAO](/etc-grants-dao/), für die BITMAIN und ANTPOOL im Juli 2022 10 Millionen US-Dollar zugesagt haben. Die ETC Cooperative ist Ende 2024 ausgestiegen, seitdem führt BITMAIN das Programm. Fragen Sie bei einem Programm nach, ob es Anträge annimmt, bevor Sie damit planen.

Da Ethereum Classic keine zentrale Kasse hat, werden alle Beiträge zum Projekt von außen finanziert. Dazu gehört die Zeit, die Mitwirkende spenden, ebenso wie finanzielle Anreize durch Förderung von Dritten.

## Wie kann ich bei der Entwicklung des Ethereum-Classic-Protokolls helfen? {#how-to-help-protocol-development}

Vorschläge für Protokoll-Upgrades reichen Sie über den [ECIP](/ecips/)-Prozess ein. Bei der Pflege der Client-Codebasen helfen Sie, indem Sie die GitHub-Repositorys der [Clients](/clients/) besuchen, an denen Sie mitarbeiten möchten.

::see-also{ids="ecip-1000"}
