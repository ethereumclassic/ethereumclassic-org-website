---
summary: "Plugin yang menambah sokongan mainnet ETC (chain 61) dan Mordor kepada klien Nethermind, dijalankan dengan --config classic."
aliases: [Nethermind ETC Plugin]
translation: machine
---

Netc ialah Nethermind ETC Plugin. Ia mengajarkan peraturan Ethereum Classic dan Mordor kepada [Nethermind](https://github.com/NethermindEth/nethermind), sebuah klien Ethereum yang ditulis dalam C#. Setiap keluaran hadir sebagai plugin sahaja dan sebagai pakej bersama Nethermind untuk Linux, macOS dan Windows.

Versi v2.3.0.2 dikeluarkan pada 2026-12-09, dibina pada Nethermind 2.3.0. Ia membaiki dua ralat konsensus di mainnet ETC, dan notanya mengesyorkan naik taraf itu untuk setiap nod mainnet. Konfigurasi `classic` dan `mordor` menggunakan snap sync dan menyediakan JSON-RPC pada 127.0.0.1:8545.

Pelombong bersambung melalui `eth_getWork` dan `eth_submitWork`. Peraturan untuk Wasp ([ECIP-1132](https://ecips.ethereumclassic.org/ECIPs/ecip-1132)) berada pada cabang `forks/wasp` dan belum ada dalam mana-mana keluaran. [Halaman PQAI](/pqai/#nethermind-etc-plugin) mengandungi arahannya.
