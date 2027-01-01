---
summary: Yang pertama daripada dua fork PQAI yang dirancang di ETC. Ia menambah EIP-7702 dan yuran asas yang ditetapkan pada sifar. Mordor disasarkan pada awal Februari 2027 dan mainnet pada Q1 2027.
aliases: [PQAI Fork 1]
caption: Akaun boleh menjalankan kod, dan yuran asasnya sifar.
translation: machine
---

Wasp ialah yang pertama daripada dua fork dalam rancangan PQAI, yang menyediakan akaun Ethereum Classic untuk hari apabila komputer kuantum mampu memecahkan tandatangan masa kini. [[ecip-1132|ECIP-1132]], oleh [[cody-burns]], [[diego-ll]] dan [[istora-mandiri]], menetapkan spesifikasinya. Ia berstatus Draft, dan blok Mordor serta mainnetnya TBD.

Fork ini mengambil lima EIP daripada naik taraf [[london]], [[cancun]] dan [[prague]] Ethereum:

- EIP-7702 membolehkan alamat sedia ada menjalankan kod kontrak. Kemudian akaun boleh menggunakannya untuk beralih kepada tandatangan pascakuantum dan mengekalkan alamatnya.
- EIP-1559 membawa format transaksi yang lebih baharu. [[ecip-1131|ECIP-1131]] menetapkan yuran asas pada sifar, jadi tiada apa yang dibakar dan pelombong menerima keseluruhan yuran.
- EIP-1153 menambah storan sementara.
- EIP-5656 menambah opcode `MCOPY`.
- EIP-6780 mengehadkan `SELFDESTRUCT` kepada kontrak yang diwujudkan dalam transaksi yang sama.

Satu devnet awam telah menjalankan Wasp sejak 2026-12-20 dengan [[core-geth]], [[geth-classic]], [[nethermind-etc-plugin]] dan [[retc]]. Pada [[community-call-65]], penyelenggara klien bersetuju untuk menyasarkan pengaktifan di Mordor pada awal Februari 2027. Sasaran untuk mainnet ialah Q1 2027. Setiap nod memerlukan keluaran baharu sebelum fork, dan [halaman PQAI](/pqai/) mengikuti sejauh mana kemajuan setiap klien. [[stinger]] ialah fork kedua.
