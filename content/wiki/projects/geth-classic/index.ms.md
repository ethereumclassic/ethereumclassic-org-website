---
summary: "Klien ETC dalam Go oleh Diego LL yang menjejaki go-ethereum huluan dan menambah sokongan natif mainnet ETC (--classic) serta Mordor."
aliases: [Go Ethereum Classic, Geth Classic, go-ethereum-classic]
translation: machine
---

Getc, singkatan bagi Go Ethereum Classic, ialah fork daripada [go-ethereum](https://github.com/ethereum/go-ethereum) yang mengikuti keluaran semasanya dan menambah peraturan Ethereum Classic dan Mordor. [[diego-ll]] menyelenggaranya, begitu juga [[core-geth]], yang berasaskan go-ethereum yang lebih lama. Keluaran Classic Geth dari 2016 hingga 2019 datang daripada fork terdahulu yang berasingan.

Versi v1.17.12-etc.1 dikeluarkan pada 2026-12-23 untuk Linux, macOS dan Windows. Ia menyasarkan had gas blok 8 juta semasa melombong dan menambah API `trace_`. Peraturan konsensus tidak berubah.

Ia membuka direktori data yang dibuat oleh Core-Geth dengan tetapan lalainya tanpa penyegerakan baharu, tetapi permulaan pertamanya menulis semula tetapan yang disimpan, jadi sandarkan direktori itu terlebih dahulu. Tetapkan `--datadir`, kerana folder lalai ialah folder yang digunakan oleh Geth biasa. Peraturan untuk Wasp ([ECIP-1132](https://ecips.ethereumclassic.org/ECIPs/ecip-1132)) berada pada cabang `forks/wasp` dan belum ada dalam mana-mana keluaran. [Halaman PQAI](/pqai/#geth-classic) mengandungi arahannya.
