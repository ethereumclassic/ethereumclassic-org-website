---
summary: "Klien pelaksanaan Scala 3 daripada Chippr Robotics, kesinambungan Mantis milik IOHK, yang menjalankan Ethereum Classic dan Mordor secara natif dengan Proof of Work Etchash."
translation: machine
---

Fukuii meneruskan Mantis, klien Scala yang ditulis oleh Input Output untuk Ethereum Classic. [[chippr-robotics]] menyelenggaranya. Ia mempunyai pangkalan kodnya sendiri, tidak dibina pada go-ethereum, Reth, Nethermind atau Besu, dan berjalan pada Java 25 atau lebih baharu.

Versi 1.0.0 dikeluarkan pada 2026-12-28. Ia menyimpan rantaian dalam susun atur baharu, jadi nod yang pernah menjalankan versi terdahulu perlu menyegerak semula sekali. Penyegerakan SNAP diaktifkan secara lalai untuk Ethereum Classic dan Mordor. Keluaran ini mengandungi peraturan Wasp daripada [ECIP-1132](https://ecips.ethereumclassic.org/ECIPs/ecip-1132) dalam keadaan dimatikan, tanpa blok pengaktifan bagi mana-mana rangkaian. Nod memerlukan keluaran yang lebih kemudian sebelum fork.

JSON-RPC mendengar pada 127.0.0.1:8546, bukan 8545 yang digunakan oleh kebanyakan klien lain. Pelombong boleh bersambung ke nod melalui Stratum, yang dimatikan sehingga diaktifkan dalam konfigurasi. Projek ini menerbitkan tarball, zip, arkib Java, pakej Ubuntu, pemasang Windows dan imej kontena yang ditandatangani. [Halaman PQAI](/pqai/#fukuii) mengandungi arahannya.
