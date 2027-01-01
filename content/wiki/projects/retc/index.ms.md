---
summary: "Klien Rust untuk Ethereum Classic dan Mordor, dibina pada Reth huluan yang tidak diubah suai, dengan penyegerakan Proof of Work, perlombongan dan peraturan ETC tersendiri."
translation: machine
---

Retc menjalankan Ethereum Classic dan Mordor pada [Reth](https://github.com/paradigmxyz/reth), sebuah klien Ethereum yang ditulis dalam Rust. Reth tidak mempunyai Proof of Work, jadi Retc membawa penyegerakan, pemeriksaan Etchash dan perlombongannya sendiri serta membiarkan kod Reth tidak diubah. Ia ditawarkan di bawah lesen Apache 2.0 dan MIT.

Projek ini menyifatkannya sebagai kod baharu yang patut dianggap eksperimen. Keluaran pertamanya, v0.1.0, diterbitkan pada 2026-12-31 dengan binari untuk Linux dan untuk Mac dengan cip Apple. Pembinaan daripada sumber memerlukan Rust 1.100 atau lebih baharu. Ia tidak mempunyai snap sync. Sesebuah nod sama ada memainkan semula rantaian dari genesis atau bermula daripada snapshot yang diterbitkan oleh projek dengan `retc download`.

Pelombong bersambung melalui `eth_getWork` dan `eth_submitWork`. Peraturan untuk Wasp ([ECIP-1132](https://ecips.ethereumclassic.org/ECIPs/ecip-1132)) berada pada cabang `forks/wasp`. [Halaman PQAI](/pqai/#retc) mengandungi arahannya.
