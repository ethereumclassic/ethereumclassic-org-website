---
title: MetaMask mit ETC nutzen
summary: So fügen Sie das Ethereum-Classic-Netzwerk (Chain-ID 61) über Chainlist oder einen eigenen Netzwerkeintrag zu MetaMask hinzu und halten dann ETC und nutzen ETC-Apps.
translation: machine
---

Öffne in MetaMask die Netzwerke und füge ein benutzerdefiniertes Netzwerk hinzu. Wähle einen erreichbaren Mainnet-RPC aus der Liste und prüfe die Angaben vor dem Speichern. Die Screenshots unten stammen von 2021.

- Network Name: `Ethereum Classic`
- New RPC URL: [Ethereum Classic Mainnet RPC](/rpc-endpoints/)
- Chain ID: `61`
- Currency Symbol (optional): `ETC`
- Block Explorer URL (optional): `https://etc.blockscout.com`

[Chainlist](https://chainlist.org/chain/61) · [MetaMask](https://support.metamask.io/configure/networks/how-to-add-a-custom-network-rpc/)

---

> Dieser Artikel wurde [von Etherplan erstellt](https://etherplan.com/2021/03/02/how-to-connect-metamask-to-ethereum-classic/15512/). Weitere Tutorials zu Ethereum Classic, Theorie und Konzepte rund um Kryptowährungen finden Sie auf [etherplan.com](https://etherplan.com).

## Schritt 1: Bei MetaMask anmelden

Melden Sie sich zuerst an, um Ihr MetaMask zu entsperren.

![Schritt 1](./01.png)

## Schritt 2: Den Startbildschirm ansehen

Sie sehen Ihren gewohnten Startbildschirm. Hier ist das Standardnetzwerk Ethereum (ETH), und Ihr Konto wird wie üblich angezeigt. Wenn Sie andere Netzwerke nutzen, erscheinen sie beim Entsperren von MetaMask als Standard, sofern Sie sie zuletzt verwendet haben.

Bei mir zeigt es Ethereum als Startnetzwerk, und mein ETH-Konto `0x48c1...EfF3` hat ein Guthaben von null.

![Schritt 2](./02.png)

## Schritt 3: Das Auswahlmenü der Netzwerke öffnen

Öffnen Sie als Nächstes das Auswahlmenü der Netzwerke. Klicken Sie dazu auf die Leiste, in der Sie das Standardnetzwerk sehen.

Wie oben zu sehen, umfasst die Standardliste das Ethereum-Mainnet und seine beliebtesten Testnets.

„Local Host 8545“ wäre eine Verbindung zu einem Ethereum-Node, wenn Sie einen auf Ihrem Rechner betreiben.

„Custom RPC“ ist die Option, eigene Netzwerke hinzuzufügen, in diesem Fall ETC.

„RPC“ steht für „Remote Procedure Call“, den Begriff für das Protokoll, über das Programme auf einem Rechner Programme auf entfernten Rechnern aufrufen.

![Schritt 3](./03.png)

## Schritt 4: Custom RPC auswählen

Klicken Sie also als Nächstes auf „Custom RPC“.

![Schritt 4](./04.png)

## Schritt 5: Das Formular für ein neues Netzwerk ansehen

Nach der Auswahl von „Custom RPC“ sehen Sie das Formular zum Hinzufügen eines Netzwerks. Oben steht ein Sicherheitshinweis, darunter fünf Optionen mit leeren Feldern für das neue Netzwerk:

- Network Name: Der Name des Netzwerks, das Sie hinzufügen möchten.
- New RPC URL: Eine URL für den RPC des Netzwerks, das Sie hinzufügen möchten.
- Chain ID: Die ID, über die Transaktionen an das Netzwerk gesendet und geleitet werden, das Sie hinzufügen möchten.
- Currency Symbol (optional): Das Währungssymbol des Netzwerks, das Sie hinzufügen möchten. „ETH“ ist zum Beispiel das Symbol für Ethereum und „ETC“ das Symbol für Ethereum Classic.
- Block Explorer URL (optional): MetaMask verlinkt pro Netzwerk Blockchain-Explorer, um Kontohistorie, neu gesendete Transaktionen und Guthaben zu prüfen. Hier tragen Sie also einen Block-Explorer für das Netzwerk ein, das Sie hinzufügen möchten.

![Schritt 5](./05.png)

## Schritt 6: Die Daten des Ethereum-Classic-Netzwerks eingeben

- Network Name: `Ethereum Classic`
- New RPC URL: [Ethereum Classic Mainnet RPC](/rpc-endpoints/)
- Chain ID: `61`
- Currency Symbol (optional): `ETC`
- Block Explorer URL (optional): `https://etc.blockscout.com`

## Schritt 7: Ethereum Classic im Auswahlmenü der Netzwerke sehen

Sobald ETC hinzugefügt ist, sehen Sie im Auswahlmenü, dass es in der Liste der Netzwerke steht.

![Schritt 7](./07.png)

## Schritt 8: Dasselbe Konto, aber auf ETC

Wenn Sie Ihr Konto öffnen, fällt Ihnen auf, dass es dasselbe ist wie Ihr ETH-Konto. Bei mir ist es dasselbe Konto `0x48c1...EfF3`.

Das liegt daran, dass ETH und ETC dasselbe Kontoformat verwenden, sodass Konten auf Ethereum auch auf Ethereum Classic nutzbar sind.

Sie erinnern sich vielleicht, dass mein ETH-Konto ein Guthaben von null hatte. Jetzt ist im selben Konto, aber auf Ethereum Classic, ein Guthaben von 1 ETC zu sehen. Das liegt daran, dass ich für diese Vorführung 1 ETC im Ethereum-Classic-Netzwerk an dieses Konto gesendet habe.

Beachten Sie auch, dass jetzt das ETC-Netzwerk in der Netzwerkleiste steht und das Guthaben mit dem Symbol „ETC“ angezeigt wird.

![Schritt 8](./08.png)

## Schritt 9: Mit demselben Konto zurück zu Ethereum

Da beide Netzwerke dasselbe Kontoformat verwenden, können Sie zurück ins Ethereum-Mainnet wechseln und sehen Ihr ETH-Konto wieder mit derselben Nummer.

![Schritt 9](./09.png)

## Schritt 10: Mit demselben Konto zurück zu Ethereum Classic

Um das ETC-Netzwerk zu nutzen, wählen Sie im Auswahlmenü der Netzwerke einfach wieder Ethereum Classic, und Sie sehen wieder Ihr ETC-Guthaben.

![Schritt 10](./10.png)

//

Ich wünsche Ihnen viel Erfolg beim Investieren in ETC und bei seiner Nutzung!

---

**Code is Law**

## Aktuelle Netzwerkdaten

Die Screenshots oben stammen vom März 2021, und die Menüs von MetaMask haben sich seitdem geändert. Die Support-Seiten von MetaMask beschreiben heute zwei Wege. Der eine ist „Add a custom network“ unter Networks. Der andere ist, die Wallet auf Chainlist zu verbinden und auf „Add Chain“ zu klicken. MetaMask weist darauf hin, dass es die Daten von Chainlist nicht pflegt, prüfen Sie die Angaben also, bevor Sie zustimmen. Der Eintrag für Ethereum Classic auf Chainlist nutzt die Chain-ID 61 (0x3d) und das Symbol ETC und führt https://etc.blockscout.com als Blockscout-Explorer. Die ältere Adresse blockscout.com/etc/mainnet aus Schritt 6 ist dorthin umgezogen. Netzwerke, die in der Erweiterung hinzugefügt werden, synchronisieren sich nicht mit MetaMask Mobile, fügen Sie ETC also auf jedem Gerät hinzu.
