---
title: FAQ für Nutzer
summary: Häufig gestellte Fragen für alle, die Hilfe bei der alltäglichen Nutzung von Ethereum Classic suchen.
translation: machine
---

> Sie finden hier keine Antwort auf Ihre Frage? Fragen Sie auf dem [Discord](/channels/)-Server der ETC-Community.

Wenn Sie ETC senden und empfangen, eine der auf Ethereum Classic deployten Anwendungen nutzen möchten oder sich fragen, wie Sie es sicher verwenden, ist diese Seite für Sie.

## Kann ich Ethereum Classic (ETC) genauso nutzen wie Ethereum (ETH)? {#can-i-use-etc-like-eth}

Ja, für Endnutzer funktioniert Ethereum Classic so gut wie genauso wie Ethereum. Sie müssen nur sicherstellen, dass die Wallet, die Anwendung, die Börse oder der sonstige Dienst, den Sie nutzen, Classic unterstützt.

Weil Ethereum Classic technisch eng mit Ethereum verwandt ist, gelten viele Anleitungen, Tutorials und Schritt-für-Schritt-Erklärungen für beide Chains. Deshalb sind die [Community-Leitfäden auf Ethereum.org](https://ethereum.org/en/learn/) sehr empfehlenswert.

Sie können MetaMask auch mit Ethereum Classic verwenden.

## Wie nutze ich ETC mit MetaMask? {#how-do-i-use-etc-with-metamask}

Sie können Ethereum Classic über die Website [ChainList.org](https://chainlist.org/chain/61) zu MetaMask hinzufügen. Wenn Sie MetaMask von Hand für einen eigenen Ethereum-Classic-RPC-Node einrichten möchten, sehen Sie sich den [MetaMask](/using-metamask-with-etc/)-Leitfaden an.

## Warum sehe ich meine ETC nicht, wenn ich eine Hardware-Wallet mit MetaMask nutze? {#hardware-wallet-etc-missing-in-metamask}

Ein [bekanntes Problem](https://github.com/MetaMask/metamask-extension/issues/16272) von MetaMask, offen seit 2022-10-25, besteht darin, dass es ETC nicht erkennt, die mit Ledger Live (und einigen anderen Hardware-Wallets) erstellt wurden. Sie können das umgehen, indem Sie die ETC aus Ledger Live an die MetaMask-Wallet senden, die Sie mit demselben Gerät eingerichtet haben.

## Ich habe versehentlich ETC an meine ETH-Adresse gesendet. Wie bekomme ich sie zurück? {#recover-etc-sent-to-an-eth-address}

Schritt 1: Keine Sorge. Solange Sie an ein Konto gesendet haben, das Sie kontrollieren oder selbst erzeugt haben, können Sie Ihr Guthaben wahrscheinlich zurückholen.

Je nach Software oder Börse gibt es verschiedene Wege der Wiederherstellung, daher können wir hier nicht alle aufführen. Suchen Sie im Netz nach „[Name des Dienstes] recover lost ETC“. Unter Umständen müssen Sie sich an den Support des Dienstes wenden, den Sie nutzen.

Zum Beispiel [Ledger Wallet](https://support.ledger.com/hc/en-us/articles/360019363320-Eth-recovery-).

## Warum schlägt meine Transaktion mit MetaMask fehl? {#why-is-my-metamask-transaction-failing}

Damit Transaktionen nicht mehrfach erzeugt werden, enthält jede Ethereum-Classic-Transaktion eine Zahl namens Nonce, die mit jeder gesendeten Transaktion um eins steigt.

Manchmal, besonders wenn Sie eine Transaktion mit niedriger Gasgebühr senden, bleibt sie im Mempool hängen. MetaMask setzt dann für die folgenden Transaktionen womöglich die falsche Nonce.

Sie können MetaMask zur richtigen Nonce zwingen, indem Sie die Nonce Ihrer letzten erfolgreichen Transaktion auf [Blockscout](https://etc.blockscout.com/) nachsehen, sie um 1 erhöhen und [die Nonce in MetaMask von Hand setzen](https://support.metamask.io/configure/transactions/how-to-customize-a-transaction-nonce/). Das Feld für eine eigene Nonce ist standardmäßig ausgeblendet, und die MetaMask-Seite zeigt, wie Sie es einschalten.

## Wie sehe ich meine Ethereum-Classic-Transaktionen ein? {#how-to-view-my-transactions}

Der beliebteste und umfangreichste Explorer für Ethereum Classic ist [Blockscout](https://etc.blockscout.com/). Im Bereich [Block-Explorer](/explorers/) finden Sie aber auch mehrere Alternativen.

::see-also{ids="blockscout"}

## Wie komme ich an ETC? {#how-can-i-get-etc}

Ethereum Classic ist an so gut wie jeder großen Kryptowährungs-[Börse](/exchanges/) gelistet. Dort können Sie ETC mit Fiatgeld kaufen oder gegen andere Kryptowährungen tauschen.

Mit einer einigermaßen modernen Grafikkarte können Sie ETC auch selbst [minen](/mining/).

## Welche Wallet empfehlen Sie für Ethereum Classic? {#which-wallet-to-use}

Je nach Einsatzzweck gibt es viele verschiedene Arten von Wallets. Mehr Informationen finden Sie im Bereich [Wallets](/wallets/).

## Welche Apps laufen im Ethereum-Classic-Netzwerk? {#what-apps-run-on-etc}

Alles Mögliche, von zentralen Börsen über DEXs, DeFi und NFTs bis zu Cross-Chain-Bridges und mehr. Im Bereich [Dienste](/services/) erfahren Sie mehr.

## Gibt es DeFi auf Ethereum Classic? {#does-ethereum-classic-have-defi}

Ja. Auf Ethereum Classic gibt es ein kleines, aber wachsendes Ökosystem für dezentrale Finanzen. Neuigkeiten finden Sie in der App-Kategorie [Finanzen](/apps/).

## Kann ich meine ETC staken? {#can-i-stake-my-etc}

Nein, zumindest nicht so wie auf einer Proof-of-Stake-Blockchain. ETC ist eine Proof-of-Work-Blockchain. Um das Netzwerk abzusichern, können Sie nur minen, nicht staken.

Es gibt einige [Lending-Protokolle](/apps/), über die Sie Ihre ETC gegen Rendite verleihen können. Sie sind aber nicht Teil des Ethereum-Classic-Protokolls selbst und bergen ein Gegenparteirisiko.

## Ich habe gehört, dass Ethereum Classic 51-%-Angriffe erlebt hat. Ist es sicher? {#is-etc-safe-after-51-attacks}

2020 hatte Ethereum Classic eine historisch sehr niedrige Hashrate, was zu einer Reihe von 51-%-Angriffen führte. Vermutlich mieteten die Angreifer Hashrate und griffen Börsen mit Double-Spend-Angriffen an. Die Börsen verloren insgesamt rund 10 Mio. $ in ETC.

Als Reaktion darauf haben die Ethereum-Classic-Clients und das weitere Ökosystem eine Reihe von Gegenmaßnahmen eingeführt, etwa längere Bestätigungszeiten an Börsen, ECIP-1099 und MESS. Seit diese Gegenmaßnahmen greifen, gab es keine weiteren 51-%-Angriffe.

Seit Ethereums Wechsel zu Proof of Stake im Jahr 2022 ist ETC außerdem die größte Chain, die sich mit GPUs minen lässt. Ihre Hashrate ist seit dem letzten 51-%-Angriff um das 50- bis 100-Fache gestiegen. Damit ist es äußerst unwahrscheinlich, dass genug Hashrate zur Miete bereitsteht, um einen weiteren 51-%-Angriff auszuführen. Selbst wenn es sie gäbe, wäre ein Angriff ohne jede Erfolgsgarantie unerschwinglich teuer.

Wie bei allen Proof-of-Work-Blockchains gehört die Möglichkeit von 51-%-Angriffen zwangsläufig zum Design des Protokolls. Je länger Ethereum Classic auf diese Weise nicht mehr angegriffen wird, desto sicherer können Beteiligte sein, dass 51-%-Angriffe der Vergangenheit angehören.

Für 51-%-Angreifer lohnt es sich ohnehin nicht, kleine Halter ins Visier zu nehmen, und sie können Ihre ETC nicht „stehlen“. Meist greifen sie Börsen an, indem sie Auszahlungen doppelt ausgeben. Bisher konnten Börsen diese vergleichsweise kleinen Angriffe verkraften und haben die beschriebenen Gegenmaßnahmen eingeführt.

MESS ist standardmäßig nicht mehr aktiv. [[ecip-1110]] hat es in Core-Geth mit dem Upgrade [[spiral]] abgeschaltet, bei Block 19,250,000 am 2024-02-05.

::see-also{ids="attack-2020-08-a attack-2020-08-b attack-2020-08-c ecip-1100 ecip-1110 how-many-confirmations"}

## Warum dauert eine ETC-Einzahlung so lange? {#how-many-confirmations}

Nach den 51-%-Angriffen von 2020 haben einige Börsen lange Einzahlungszeiten für Ethereum Classic festgelegt, und am 2020-08-08 hob Coinbase seine Bestätigungszeit für ETC auf etwa zwei Wochen an. Lange Wartezeiten schützen eine Börse vor Double Spends, doch Nutzer warten länger, bis Einzahlungen gutgeschrieben werden.

Die Hashrate von ETC ist seit diesen Angriffen um das 50- bis 100-Fache gestiegen, sodass Börsen Spielraum haben, weniger Bestätigungen zu verlangen.

::see-also{ids="attack-2020-08-a attack-2020-08-b attack-2020-08-c is-etc-safe-after-51-attacks"}

## Was ist eine Blockchain? {#what-is-a-blockchain}

Eine Blockchain ist eine besondere Art verteilter Datenbank. Ihre wichtigste Eigenschaft ist, dass niemand sie kontrolliert! Es gibt niemanden, dem alle bei der Verwaltung vertrauen müssen. Deshalb nennt man Blockchains vertrauenslos. Nutzer reichen Aufgaben in _Transaktionen_ ein, die zu _Blöcken_ gebündelt und zu _Ketten_ verknüpft werden.

- [How does a blockchain work - Simply Explained](https://youtu.be/SSo_EIwHSd4)
- [Blockchain In 7 Minutes](https://youtu.be/yubzJw0uiE4)
- [Blockchain Technology for Dummies - Blockchain Explained Simply](https://youtu.be/2yJqjTiwpxM)
- [Blockchain Explained](https://youtu.be/QphJEO9ZX6s)

## Was ist Ether? {#what-is-ether}

Ether ist die native Kryptowährung von Ethereum Classic und wird an Börsen unter dem Ticker ETC gehandelt. Neue Ether entstehen als Belohnung für Miner, die die Transaktionen und Berechnungen in der EVM von Ethereum Classic validieren.

Ether und ETC bezeichnen die native Kryptowährung, mit der Aufgaben wie das Installieren neuer Smart Contracts bezahlt werden.
[What is Ether and Ethereum?](https://youtu.be/fjnovGRQrRE)

## Was ist Gas? {#what-is-gas}

Gas ist die Einheit, die den Rechenaufwand einer Transaktion misst, etwa für das Deployment eines Smart Contracts. Jede Transaktion bezahlt ihr Gas in ETC. Das schreckt Spam ab und verteilt die Ressourcen des Netzwerks.

- [Ethereum Gas Explained](https://youtu.be/hQ78FVSv-vs)
- [Ether vs Gas difference | Programmer explains](https://youtu.be/cZ0rYWJzeow)
- [Gas Price and Transaction Nonce](https://mirror.xyz/0x4B0728B9B1E45583bFb8bD738C9C6c8906f2841d/gYK5HwZjAHZuoZXb5FcwcKbGedfX7MbCNt7Dei6oyeM)
