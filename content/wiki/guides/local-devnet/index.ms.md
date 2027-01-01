---
title: Menjalankan Devnet Setempat
summary: Cara menjalankan rantaian Ethereum Classic persendirian di mesin anda sendiri semasa pembangunan, dengan Core-Geth dan genesis ETC, atau dengan Anvil dan Hardhat yang ditetapkan pada peraturan Shanghai yang sepadan dengan naik taraf Spiral di mainnet.
translation: machine
---

Devnet ialah rantaian yang berjalan di mesin anda sahaja. Blok muncul secepat yang anda mahu, akaun bermula dengan ETC ujian sebanyak yang anda berikan, dan anda boleh memadamkan seluruh rantaian lalu bermula semula. Gunakannya semasa menulis dan menguji kontrak, kemudian beralih ke testnet awam [[mordor|Mordor]] sebelum keluaran di mainnet.

Satu perkara yang mesti betul ialah set peraturan. Devnet yang menjalankan peraturan Ethereum yang lebih baharu daripada ETC akan menerima kod yang ditolak oleh mainnet. Kami menyemak persediaan di bawah pada 2026-11-23.

## Peraturan yang Dijalankan Mainnet

Mainnet ETC berada pada [[spiral]], [[ecip-1109]], yang diaktifkan pada blok 19,250,000 pada 2024-02-05. Spiral membawa masuk perubahan pelaksanaan naik taraf Shanghai Ethereum, antaranya opcode `PUSH0`, dan meninggalkan `PREVRANDAO` (EIP-4399) serta pengeluaran (EIP-4895) ([ECIP-1109](https://ecips.ethereumclassic.org/ECIPs/ecip-1109)). Naik taraf terbaharu dalam senarai naik taraf rangkaian ialah Spiral ([ECIP-1066](https://ecips.ethereumclassic.org/ECIPs/ecip-1066)). [[olympia]] masih berupa draf tanpa blok pengaktifan.

ETC tidak pernah menerima pakai pasaran yuran EIP-1559. [[mystique]] meninggalkan EIP-1559 dan opcode `BASEFEE` (EIP-3198) kerana ia bercanggah dengan dasar monetari ETC ([ECIP-1104](https://ecips.ethereumclassic.org/ECIPs/ecip-1104)). Kontrak yang membaca `block.basefee` akan gagal di ETC.

Jadi tetapan Ethereum yang paling hampir ialah Shanghai, tanpa yuran asas. Kompil dengan sasaran EVM Shanghai. Pengkompil Solidity dan Foundry secara lalai menggunakan sasaran yang lebih baharu (Osaka dan Prague pada masa ini), yang opcode `MCOPY`, `TSTORE` dan `TLOAD`-nya tidak wujud di ETC ([dokumentasi Solidity](https://docs.soliditylang.org/en/latest/using-the-compiler.html), [dokumentasi Foundry](https://getfoundry.sh/config/reference/solidity-compiler)).

```toml
# foundry.toml
[profile.default]
evm_version = "shanghai"
```

## Core-Geth dengan Genesis ETC

[[core-geth]] ialah klien yang mengikut peraturan ETC dengan tepat, jadi rantaian Core-Geth persendirian ialah devnet yang paling setia. Dua mod pembangunan terbina dalamnya tidak sepadan dengan mainnet. Dalam v1.12.23, `geth --dev` memulakan rantaian proof-of-authority berdasarkan peraturan Shanghai Ethereum selepas The Merge, termasuk yuran asas, manakala `geth --dev.pow` memulakan rantaian Proof of Work berdasarkan peraturan gaya ETC yang terhenti pada Istanbul, jadi ia menolak `PUSH0`. Kedua-duanya tidak mempunyai mod mainnet ETC. Rantaian daripada fail genesis anda sendiri mempunyainya.

Simpan yang berikut sebagai `etc-dev.json`. Ia menghidupkan setiap naik taraf ETC hingga Spiral pada blok 0, membayar ganjaran blok ETC dan membiayai satu akaun dengan 1,000 ETC ujian. Alamat itu ialah akaun ujian lalai pertama Foundry dan Hardhat, jadi alat mereka sudah memegang kuncinya.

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

Tetapan fork itu ialah tetapan yang dicetak oleh `geth dumpgenesis --mordor` untuk Mordor, dengan setiap blok ditetapkan kepada 0. Jangan masukkan ID rangkaian dalam fail dan berikannya pada baris perintah. Dengan ID rangkaian di dalam blok config, v1.12.23 menulis genesis lalu ranap semasa dimulakan setiap kali kami mencuba.

Tulis genesis, kemudian mulakan nod dengan perlombongan dihidupkan dan tanpa rakan sebaya.

```bash
geth --datadir ./devnet init etc-dev.json

geth --datadir ./devnet --networkid 1337 --nodiscover --maxpeers 0 \
  --mine --miner.threads 1 \
  --miner.etherbase 0xf39fd6e51aad88f6f4ce6ab8827279cfffb92266 \
  --fakepow \
  --http --http.addr 127.0.0.1 --http.port 8545 --http.api eth,net,web3
```

`--fakepow` menghentikan nod daripada memeriksa proof of work, yang menjadikan blok murah. Pelombong masih membina set data Ethash kira-kira 1 GB sebelum blok pertama, dan di mesin kami blok 1 muncul selepas kira-kira satu setengah minit. Selepas itu nod melombong satu blok setiap beberapa saat dan membayar 5 ETC kepada etherbase, iaitu ganjaran era ETC yang pertama. Halakan dompet atau alat pelancaran ke `http://127.0.0.1:8545` dengan ID rantaian 1337.

Kami menjalankan perintah ini dengan Core-Geth v1.12.23 di Linux dan menyemak peraturannya dengan menguji opcode. `PUSH0` berfungsi, manakala `BASEFEE`, `TLOAD`, `MCOPY` dan `BLOBHASH` ditolak, seperti di mainnet. [Tutorial rangkaian persendirian](https://etclabscore.github.io/core-geth/tutorials/private-network/) Core-Geth sendiri merangkumi persediaan berbilang nod dan menggunakan tetapan fork gaya Ethereum.

## Anvil dan Hardhat

Simulator setempat bermula dalam sesaat dan diset semula antara larian ujian, sesuai untuk ujian unit. Kedua-duanya tidak mempunyai mod ETC, jadi tetapkan hardfork kepada Shanghai dan ID rantaian kepada 61.

```bash
anvil --hardfork shanghai --chain-id 61
```

Kami menjalankannya dengan Anvil 1.8.6. Ia melaporkan ID rantaian 61 dan menolak opcode Cancun. Tanpa `--hardfork`, Anvil menjalankan peraturan Ethereum terkini, dengan `TLOAD` dan `MCOPY` berfungsi ([rujukan Anvil](https://getfoundry.sh/anvil/reference/)). ID rantaian hanya mengubah apa yang dilaporkan oleh nod dan cara transaksi ditandatangani, bukan peraturannya.

Hardhat menerima dua tetapan yang sama dalam konfigurasi rangkaiannya. Hardfork lalainya ialah Osaka dalam Hardhat 3 dan Prague dalam Hardhat 2 ([konfigurasi Hardhat](https://hardhat.org/docs/reference/configuration)). Kami mengambil maklumat ini daripada dokumentasi dan tidak menjalankannya.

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

Kedua-dua simulator mengekalkan EIP-1559 di bawah Shanghai. Blok membawa yuran asas, `BASEFEE` berfungsi dan transaksi jenis 2 diterima, sedangkan tiada satu pun berlaku di ETC. Ujian yang lulus di sini dan menyentuh `block.basefee` atau medan EIP-1559 akan gagal di mainnet. Jalankan ujian yang sama terhadap devnet Core-Geth atau Mordor sebelum anda melancarkan.

## Hyperledger Besu

Besu menjalankan ETC selama bertahun-tahun, tetapi tiada keluaran semasa yang berbuat demikian. Besu 26.2.0 membuang ETC dan Mordor, bersama setiap hard fork ETC ([nota keluaran](https://github.com/besu-eth/besu/releases/tag/26.2.0)), dan 26.8.1 menggugurkan rangkaian `dev`-nya ([nota keluaran](https://github.com/besu-eth/besu/releases/tag/26.8.1)). [[besu-etc-plugin|Besu ETC Plugin]] menambah semula mainnet ETC dan Mordor ke Besu ([README](https://github.com/besu-etc/besu-etc-plugin)) dan tidak menerangkan rangkaian pembangunan. Untuk devnet ETC, gunakan Core-Geth.
