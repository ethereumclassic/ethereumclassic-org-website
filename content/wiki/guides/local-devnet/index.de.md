---
title: Ein lokales Devnet betreiben
summary: So betreiben Sie während der Entwicklung eine private Ethereum-Classic-Chain auf Ihrem eigenen Rechner, mit Core-Geth und einer ETC-Genesis oder mit Anvil und Hardhat, eingestellt auf die Shanghai-Regeln, die dem Spiral-Upgrade des Mainnets entsprechen.
translation: machine
---

Ein Devnet ist eine Chain, die nur auf Ihrem Rechner läuft. Blöcke kommen so schnell, wie Sie wollen, Konten starten mit so viel Test-ETC, wie Sie ihnen geben, und Sie können die ganze Chain löschen und von vorn beginnen. Nutzen Sie eines, während Sie Contracts schreiben und testen, und wechseln Sie dann vor einem Release auf dem Mainnet ins öffentliche [[mordor|Mordor]]-Testnet.

Das Wichtigste ist, den richtigen Regelsatz zu wählen. Ein Devnet mit neueren Ethereum-Regeln als ETC akzeptiert Code, den das Mainnet ablehnt. Wir haben die folgenden Setups am 2026-11-23 geprüft.

## Welche Regeln im Mainnet gelten

Das ETC-Mainnet steht auf [[spiral]], [[ecip-1109]], aktiviert bei Block 19,250,000 am 2024-02-05. Spiral brachte die Execution-Änderungen des Ethereum-Upgrades Shanghai, darunter den Opcode `PUSH0`, und ließ `PREVRANDAO` (EIP-4399) und Auszahlungen (EIP-4895) weg ([ECIP-1109](https://ecips.ethereumclassic.org/ECIPs/ecip-1109)). Das neueste Upgrade in der Liste der Netzwerk-Upgrades ist Spiral ([ECIP-1066](https://ecips.ethereumclassic.org/ECIPs/ecip-1066)). [[olympia]] ist noch ein Entwurf ohne Aktivierungsblock.

ETC hat den Gebührenmarkt aus EIP-1559 nie übernommen. [[mystique]] ließ EIP-1559 und den Opcode `BASEFEE` (EIP-3198) weg, weil sie mit der Geldpolitik von ETC in Konflikt stehen ([ECIP-1104](https://ecips.ethereumclassic.org/ECIPs/ecip-1104)). Ein Contract, der `block.basefee` liest, schlägt auf ETC fehl.

Die nächstliegende Ethereum-Einstellung ist daher Shanghai ohne die Base Fee. Kompilieren Sie mit dem EVM-Ziel Shanghai. Der Solidity-Compiler und Foundry verwenden standardmäßig neuere Ziele (derzeit Osaka und Prague), deren Opcodes `MCOPY`, `TSTORE` und `TLOAD` es auf ETC nicht gibt ([Solidity-Dokumentation](https://docs.soliditylang.org/en/latest/using-the-compiler.html), [Foundry-Dokumentation](https://getfoundry.sh/config/reference/solidity-compiler)).

```toml
# foundry.toml
[profile.default]
evm_version = "shanghai"
```

## Core-Geth mit einer ETC-Genesis

[[core-geth]] ist der Client, der die Regeln von ETC genau befolgt, daher ist eine private Core-Geth-Chain das originalgetreueste Devnet. Seine beiden eingebauten Entwicklungsmodi entsprechen nicht dem Mainnet. In v1.12.23 startet `geth --dev` eine Proof-of-Authority-Chain nach Ethereums Shanghai-Regeln nach „The Merge“, einschließlich Base Fee, und `geth --dev.pow` startet eine Proof-of-Work-Chain mit Regeln im ETC-Stil, die bei Istanbul enden, sodass `PUSH0` abgelehnt wird. Keiner von beiden bildet das ETC-Mainnet ab. Eine Chain aus Ihrer eigenen Genesis-Datei tut das.

Speichern Sie dies als `etc-dev.json`. Es aktiviert jedes ETC-Upgrade bis Spiral bei Block 0, zahlt die ETC-Blockbelohnung und stattet ein Konto mit 1.000 Test-ETC aus. Die Adresse ist das erste Standard-Testkonto von Foundry und Hardhat, deren Werkzeuge also bereits den Schlüssel dazu haben.

```json
{
  "config": {
    "chainId": 1337,
    "eip2FBlock": 0, "eip7FBlock": 0, "eip150Block": 0, "eip155Block": 0,
    "eip160Block": 0, "eip161FBlock": 0, "eip170FBlock": 0,
    "eip100FBlock": 0, "eip140FBlock": 0, "eip198FBlock": 0, "eip211FBlock": 0,
    "eip212FBlock": 0, "eip213FBlock": 0, "eip214FBlock": 0, "eip658FBlock": 0,
    "eip145FBlock": 0, "eip1014FBlock": 0, "eip1052FBlock": 0,
    "eip152FBlock": 0, "eip1108FBlock": 0, "eip1344FBlock": 0, "eip1884FBlock": 0,
    "eip2028FBlock": 0, "eip2200FBlock": 0,
    "eip2565FBlock": 0, "eip2718FBlock": 0, "eip2929FBlock": 0, "eip2930FBlock": 0,
    "eip3541FBlock": 0, "eip3529FBlock": 0,
    "eip3651FBlock": 0, "eip3855FBlock": 0, "eip3860FBlock": 0, "eip6049FBlock": 0,
    "ecip1017FBlock": 0, "ecip1017EraRounds": 5000000,
    "ecip1099FBlock": 0,
    "disposalBlock": 0,
    "ethash": {}
  },
  "nonce": "0x0000000000000042",
  "timestamp": "0x0",
  "extraData": "0x",
  "gasLimit": "0x1c9c380",
  "difficulty": "0x1",
  "mixHash": "0x0000000000000000000000000000000000000000000000000000000000000000",
  "coinbase": "0x0000000000000000000000000000000000000000",
  "alloc": {
    "0xf39fd6e51aad88f6f4ce6ab8827279cfffb92266": { "balance": "0x3635c9adc5dea00000" }
  }
}
```

Die Fork-Einstellungen entsprechen denen, die `geth dumpgenesis --mordor` für Mordor ausgibt, wobei jeder Block auf 0 gesetzt ist. Lassen Sie die Netzwerk-ID aus der Datei weg und übergeben Sie sie auf der Kommandozeile. Mit einer Netzwerk-ID im Config-Block schrieb v1.12.23 die Genesis und stürzte dann bei jedem unserer Versuche beim Start ab.

Schreiben Sie die Genesis und starten Sie dann den Node mit aktiviertem Mining und ohne Peers.

```bash
geth --datadir ./devnet init etc-dev.json

geth --datadir ./devnet --networkid 1337 --nodiscover --maxpeers 0 \
  --mine --miner.threads 1 \
  --miner.etherbase 0xf39fd6e51aad88f6f4ce6ab8827279cfffb92266 \
  --fakepow \
  --http --http.addr 127.0.0.1 --http.port 8545 --http.api eth,net,web3
```

`--fakepow` sorgt dafür, dass der Node den Proof of Work nicht mehr prüft, wodurch Blöcke günstig bleiben. Der Miner baut vor dem ersten Block trotzdem einen Ethash-Datensatz von etwa 1 GB auf, und auf unserem Rechner kam Block 1 nach etwa anderthalb Minuten. Danach minte der Node alle paar Sekunden einen Block und zahlte 5 ETC an die Etherbase, die Belohnung der ersten ETC-Ära. Richten Sie eine Wallet oder ein Deployment-Werkzeug auf `http://127.0.0.1:8545` mit der Chain-ID 1337.

Wir haben diese Befehle mit Core-Geth v1.12.23 unter Linux ausgeführt und die Regeln durch Ausprobieren der Opcodes geprüft. `PUSH0` funktionierte, und `BASEFEE`, `TLOAD`, `MCOPY` und `BLOBHASH` wurden abgelehnt, wie im Mainnet. Das [Tutorial zum privaten Netzwerk](https://etclabscore.github.io/core-geth/tutorials/private-network/) von Core-Geth selbst behandelt Setups mit mehreren Nodes und verwendet Fork-Einstellungen im Ethereum-Stil.

## Anvil und Hardhat

Lokale Simulatoren starten in einer Sekunde und setzen sich zwischen Testläufen zurück, was für Unit-Tests passt. Keiner hat einen ETC-Modus, setzen Sie daher die Hard Fork auf Shanghai und die Chain-ID auf 61.

```bash
anvil --hardfork shanghai --chain-id 61
```

Wir haben dies mit Anvil 1.8.6 ausgeführt. Es meldete die Chain-ID 61 und lehnte die Cancun-Opcodes ab. Ohne `--hardfork` läuft Anvil mit den neuesten Ethereum-Regeln, bei denen `TLOAD` und `MCOPY` funktionieren ([Anvil-Referenz](https://getfoundry.sh/anvil/reference/)). Die Chain-ID ändert nur, was der Node meldet und wie Transaktionen signiert werden, nicht die Regeln.

Hardhat nimmt dieselben beiden Einstellungen in seiner Netzwerkkonfiguration entgegen. Seine Standard-Hard-Fork ist Osaka in Hardhat 3 und Prague in Hardhat 2 ([Hardhat-Konfiguration](https://hardhat.org/docs/reference/configuration)). Wir haben dies der Dokumentation entnommen und nicht ausgeführt.

```js
// hardhat.config.js, Hardhat 3
export default {
  networks: {
    hardhatMainnet: {
      type: "edr-simulated",
      chainType: "l1",
      hardfork: "shanghai",
      chainId: 61,
    },
  },
  solidity: { version: "0.8.30", settings: { evmVersion: "shanghai" } },
};
```

Beide Simulatoren behalten EIP-1559 auch unter Shanghai bei. Blöcke tragen eine Base Fee, `BASEFEE` funktioniert, und Transaktionen vom Typ 2 werden akzeptiert. Nichts davon gilt auf ETC. Ein Test, der hier besteht und `block.basefee` oder EIP-1559-Felder berührt, schlägt im Mainnet fehl. Führen Sie dieselben Tests vor dem Deployment gegen das Core-Geth-Devnet oder Mordor aus.

## Hyperledger Besu

Besu unterstützte ETC jahrelang, doch kein aktuelles Release tut das. Besu 26.2.0 entfernte ETC und Mordor samt jeder ETC-Hard-Fork ([Release Notes](https://github.com/besu-eth/besu/releases/tag/26.2.0)), und 26.8.1 strich sein `dev`-Netzwerk ([Release Notes](https://github.com/besu-eth/besu/releases/tag/26.8.1)). Das [[besu-etc-plugin|Besu ETC Plugin]] fügt Besu das ETC-Mainnet und Mordor wieder hinzu ([README](https://github.com/besu-etc/besu-etc-plugin)) und beschreibt kein Entwicklungsnetzwerk. Nutzen Sie für ein ETC-Devnet Core-Geth.
