---
title: Εκτέλεση τοπικού devnet
summary: Πώς να εκτελέσετε μια ιδιωτική αλυσίδα Ethereum Classic στον δικό σας υπολογιστή κατά την ανάπτυξη, με το Core-Geth και ένα ETC genesis ή με τα Anvil και Hardhat ρυθμισμένα στους κανόνες Shanghai, που ταιριάζουν με την αναβάθμιση Spiral του mainnet.
translation: machine
---

Ένα devnet είναι μια αλυσίδα που τρέχει μόνο στον υπολογιστή σας. Τα μπλοκ έρχονται όσο γρήγορα θέλετε, οι λογαριασμοί ξεκινούν με όσο δοκιμαστικό ETC τους δώσετε, και μπορείτε να διαγράψετε ολόκληρη την αλυσίδα και να αρχίσετε από την αρχή. Χρησιμοποιήστε ένα όσο γράφετε και δοκιμάζετε συμβόλαια, και μετά περάστε στο δημόσιο testnet [[mordor|Mordor]] πριν από μια κυκλοφορία στο mainnet.

Το μόνο που πρέπει οπωσδήποτε να πετύχετε είναι το σωστό σύνολο κανόνων. Ένα devnet που εφαρμόζει κανόνες του Ethereum νεότερους από εκείνους του ETC θα δεχτεί κώδικα που το mainnet απορρίπτει. Ελέγξαμε τις παρακάτω διαμορφώσεις στις 2026-11-23.

## Ποιους κανόνες εφαρμόζει το mainnet

Το mainnet του ETC βρίσκεται στο [[spiral]], [[ecip-1109]], που ενεργοποιήθηκε στο μπλοκ 19.250.000 στις 2024-02-05. Το Spiral έφερε τις αλλαγές εκτέλεσης της αναβάθμισης Shanghai του Ethereum, μεταξύ των οποίων το opcode `PUSH0`, και άφησε εκτός το `PREVRANDAO` (EIP-4399) και τις αναλήψεις (EIP-4895) ([ECIP-1109](https://ecips.ethereumclassic.org/ECIPs/ecip-1109)). Η νεότερη αναβάθμιση στη λίστα αναβαθμίσεων δικτύου είναι το Spiral ([ECIP-1066](https://ecips.ethereumclassic.org/ECIPs/ecip-1066)). Το [[olympia]] είναι ακόμη προσχέδιο χωρίς μπλοκ ενεργοποίησης.

Το ETC δεν υιοθέτησε ποτέ την αγορά τελών του EIP-1559. Το [[mystique]] άφησε εκτός το EIP-1559 και το opcode `BASEFEE` (EIP-3198), επειδή συγκρούονται με τη νομισματική πολιτική του ETC ([ECIP-1104](https://ecips.ethereumclassic.org/ECIPs/ecip-1104)). Ένα συμβόλαιο που διαβάζει το `block.basefee` αποτυγχάνει στο ETC.

Επομένως, η πλησιέστερη ρύθμιση του Ethereum είναι το Shanghai, χωρίς το βασικό τέλος. Κάντε compile με στόχο EVM το Shanghai. Ο compiler της Solidity και το Foundry έχουν ως προεπιλογή νεότερους στόχους (σήμερα Osaka και Prague), των οποίων τα opcodes `MCOPY`, `TSTORE` και `TLOAD` δεν υπάρχουν στο ETC ([τεκμηρίωση Solidity](https://docs.soliditylang.org/en/latest/using-the-compiler.html), [τεκμηρίωση Foundry](https://getfoundry.sh/config/reference/solidity-compiler)).

```toml
# foundry.toml
[profile.default]
evm_version = "shanghai"
```

## Core-Geth με ETC genesis

Το [[core-geth]] είναι ο client που ακολουθεί ακριβώς τους κανόνες του ETC, επομένως μια ιδιωτική αλυσίδα Core-Geth είναι το πιο πιστό devnet. Οι δύο ενσωματωμένες λειτουργίες ανάπτυξής του δεν ταιριάζουν με το mainnet. Στην v1.12.23, η εντολή `geth --dev` ξεκινά μια αλυσίδα proof-of-authority με τους κανόνες Shanghai του Ethereum μετά το merge, μαζί με το βασικό τέλος, και η `geth --dev.pow` ξεκινά μια αλυσίδα απόδειξης εργασίας με κανόνες τύπου ETC που σταματούν στο Istanbul, οπότε απορρίπτει το `PUSH0`. Καμία από τις δύο δεν έχει λειτουργία ETC mainnet. Μια αλυσίδα από το δικό σας αρχείο genesis έχει.

Αποθηκεύστε το παρακάτω ως `etc-dev.json`. Ενεργοποιεί κάθε αναβάθμιση του ETC μέχρι και το Spiral στο μπλοκ 0, πληρώνει την ανταμοιβή μπλοκ του ETC και χρηματοδοτεί έναν λογαριασμό με 1.000 δοκιμαστικά ETC. Η διεύθυνση είναι ο πρώτος προεπιλεγμένος δοκιμαστικός λογαριασμός των Foundry και Hardhat, οπότε τα εργαλεία τους έχουν ήδη το κλειδί του.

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

Οι ρυθμίσεις των forks είναι αυτές που εμφανίζει η εντολή `geth dumpgenesis --mordor` για το Mordor, με κάθε μπλοκ ορισμένο στο 0. Αφήστε το network ID εκτός αρχείου και περάστε το στη γραμμή εντολών. Με network ID μέσα στο μπλοκ config, η v1.12.23 έγραφε το genesis και μετά κατέρρεε κατά την εκκίνηση σε κάθε δοκιμή μας.

Γράψτε το genesis και μετά ξεκινήστε τον κόμβο με ενεργή την εξόρυξη και χωρίς peers.

```bash
geth --datadir ./devnet init etc-dev.json

geth --datadir ./devnet --networkid 1337 --nodiscover --maxpeers 0 \
  --mine --miner.threads 1 \
  --miner.etherbase 0xf39fd6e51aad88f6f4ce6ab8827279cfffb92266 \
  --fakepow \
  --http --http.addr 127.0.0.1 --http.port 8545 --http.api eth,net,web3
```

Το `--fakepow` σταματά τον έλεγχο της απόδειξης εργασίας από τον κόμβο, κάτι που κρατά τα μπλοκ φθηνά. Ο miner εξακολουθεί να δημιουργεί ένα Ethash dataset περίπου 1 GB πριν από το πρώτο μπλοκ, και στο μηχάνημά μας το μπλοκ 1 ήρθε μετά από περίπου ενάμισι λεπτό. Μετά από αυτό ο κόμβος εξόρυσσε ένα μπλοκ κάθε λίγα δευτερόλεπτα και πλήρωνε 5 ETC στο etherbase, την ανταμοιβή της πρώτης εποχής του ETC. Συνδέστε ένα πορτοφόλι ή εργαλείο deploy στο `http://127.0.0.1:8545` με chain ID 1337.

Εκτελέσαμε αυτές τις εντολές με το Core-Geth v1.12.23 σε Linux και ελέγξαμε τους κανόνες δοκιμάζοντας opcodes. Το `PUSH0` λειτούργησε, ενώ τα `BASEFEE`, `TLOAD`, `MCOPY` και `BLOBHASH` απορρίφθηκαν, όπως στο mainnet. Ο [οδηγός ιδιωτικού δικτύου](https://etclabscore.github.io/core-geth/tutorials/private-network/) του ίδιου του Core-Geth καλύπτει διατάξεις με πολλούς κόμβους και χρησιμοποιεί ρυθμίσεις fork τύπου Ethereum.

## Anvil και Hardhat

Οι τοπικοί προσομοιωτές ξεκινούν σε ένα δευτερόλεπτο και μηδενίζονται μεταξύ των εκτελέσεων των δοκιμών, κάτι που ταιριάζει στα unit tests. Κανένας δεν έχει λειτουργία ETC, οπότε ορίστε το hardfork σε Shanghai και το chain ID σε 61.

```bash
anvil --hardfork shanghai --chain-id 61
```

Το εκτελέσαμε με το Anvil 1.8.6. Ανέφερε chain ID 61 και απέρριψε τα opcodes του Cancun. Χωρίς το `--hardfork` το Anvil εφαρμόζει τους πιο πρόσφατους κανόνες του Ethereum, όπου τα `TLOAD` και `MCOPY` λειτουργούν ([αναφορά Anvil](https://getfoundry.sh/anvil/reference/)). Το chain ID αλλάζει μόνο ό,τι αναφέρει ο κόμβος και τον τρόπο υπογραφής των συναλλαγών, όχι τους κανόνες.

Το Hardhat δέχεται τις ίδιες δύο ρυθμίσεις στη διαμόρφωση δικτύου του. Το προεπιλεγμένο hardfork του είναι το Osaka στο Hardhat 3 και το Prague στο Hardhat 2 ([διαμόρφωση Hardhat](https://hardhat.org/docs/reference/configuration)). Το πήραμε από την τεκμηρίωση και δεν το εκτελέσαμε.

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

Και οι δύο προσομοιωτές διατηρούν το EIP-1559 στο Shanghai. Τα μπλοκ έχουν βασικό τέλος, το `BASEFEE` λειτουργεί και γίνονται δεκτές συναλλαγές τύπου 2, τίποτα από τα οποία δεν ισχύει στο ETC. Μια δοκιμή που περνά εδώ και αγγίζει το `block.basefee` ή πεδία του EIP-1559 αποτυγχάνει στο mainnet. Εκτελέστε τις ίδιες δοκιμές στο devnet Core-Geth ή στο Mordor πριν κάνετε deploy.

## Hyperledger Besu

Το Besu υποστήριζε το ETC για χρόνια, αλλά καμία τρέχουσα έκδοση δεν το υποστηρίζει. Το Besu 26.2.0 αφαίρεσε το ETC και το Mordor, μαζί με κάθε hard fork του ETC ([σημειώσεις έκδοσης](https://github.com/besu-eth/besu/releases/tag/26.2.0)), και το 26.8.1 κατάργησε το δίκτυο `dev` ([σημειώσεις έκδοσης](https://github.com/besu-eth/besu/releases/tag/26.8.1)). Το [[besu-etc-plugin|Besu ETC Plugin]] προσθέτει ξανά το ETC mainnet και το Mordor στο Besu ([README](https://github.com/besu-etc/besu-etc-plugin)) και δεν περιγράφει δίκτυο ανάπτυξης. Για ένα ETC devnet, χρησιμοποιήστε το Core-Geth.
