---
summary: Klien Go untuk Ethereum Classic dan testnet Mordor, hiliran go-ethereum yang menggabungkan keluaran hulu, diselenggara oleh Diego LL.
translation: machine
---

Core-Geth ialah hiliran [go-ethereum](https://github.com/ethereum/go-ethereum) yang mengekalkan RPC, CLI dan susun atur storan hulu sambil menambah konfigurasi untuk Ethereum Classic, testnet Mordor dan rantaian proof-of-work lain. Ethereum Classic Core mengumumkannya pada 2020-03-05 sebagai satu distribusi go-ethereum. Pada 2020-05-21, ETC Labs Core menerbitkan panduan untuk pengendali nod yang berpindah daripada Parity ke Core-Geth.

[[etc-cooperative]] mengumumkan pada 2021-12-22 bahawa ia membiayai pembangunan Core-Geth. [[diego-ll]] menyelenggara klien ini hari ini. Keluaran dihantar dari repositori `etclabscore/core-geth` di bawah LGPL-3.0, dengan binaan untuk Linux, macOS, Windows dan beberapa sasaran ARM. Keluaran terkini pada masa penulisan ialah v1.12.23, diterbitkan pada 2026-08-14, yang membawa balik penyahkodan mesej p2p tertunda daripada go-ethereum.

Klien ini menyegerak dalam mod snap atau penuh dan menyimpan sejarah penuh dengan `--gcmode archive`. Teks [[ecip-1100]] menggunakan `etclabscore/core-geth` sebagai pelaksanaan rujukan MESS.

Kerja pada Wasp ([ECIP-1132](https://ecips.ethereumclassic.org/ECIPs/ecip-1132)) berada di cabang `forks/wasp` dan belum ada dalam mana-mana keluaran setakat 2026-12-28. Kebanyakan nod di rangkaian menjalankan Core-Geth, dan [halaman PQAI](/pqai/) mengandungi arahan untuk empat klien yang lain.
