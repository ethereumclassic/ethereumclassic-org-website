---
title: Serangan Bootnode Memaksa Tampalan Kecemasan Core-Geth
summary: Pada 2026-03-18, Core-Geth v1.12.21 (Aegis) dikeluarkan sebagai tampalan kecemasan terhadap serangan yang menyebabkan bootnode ETC ranap berulang kali melalui handshake ECIES yang cacat.
aliases: [Aegis, Core-Geth v1.12.21]
caption: Core-Geth v1.12.21 menampal serangan ranap berulang ke atas bootnode.
translation: machine
---

[[core-geth]] v1.12.21, yang dinamakan Aegis, diterbitkan pada 2026-03-18 pada 23:26 UTC sebagai "tampalan kecemasan yang menangani serangan aktif terhadap bootnode Ethereum Classic". Trafik P2P berniat jahat mengeksploitasi ketiadaan pengesahan input dalam laluan handshake ECIES, "menyebabkan nod ranap berulang kali apabila dimulakan semula". Keluaran itu mengambil (cherry-pick) tiga pembaikan huluan go-ethereum, iaitu panjang minimum ciphertext yang diperbetulkan, semakan bahawa kunci awam pihak jauh berada pada lengkung yang dijangkakan, dan had 2 KB pada mesej handshake RLPx. Ia tidak membawa sebarang perubahan konsensus ([Aegis](https://github.com/etclabscore/core-geth/releases/tag/v1.12.21)).

Keluaran sebelumnya, v1.12.20, bertarikh 2024-06-10 ([Prophasis](https://github.com/etclabscore/core-geth/releases/tag/v1.12.20)). go-ethereum telah menerbitkan nasihat keselamatan bagi ranap itu (CVE-2026-22862) pada 2026-01-13 dan bagi kelemahan lengkung tidak sah (CVE-2026-26315) pada 2026-02-18 ([GHSA-mr7q-c9w9-wh4h](https://github.com/advisories/GHSA-mr7q-c9w9-wh4h), [GHSA-m6j8-rg6r-7mv8](https://github.com/advisories/GHSA-m6j8-rg6r-7mv8)).

Halaman audit keselamatan ethereumclassic.com menyatakan bahawa barisan itu "telah berjalan selama 21 bulan tanpa penyelenggaraan keselamatan", bahawa penyelenggara etclabscore menghasilkan v1.12.21 daripada pembaikan yang didedahkan secara persendirian oleh pembangun teras ETC, kira-kira lima jam selepas serangan itu dilaporkan, dan bahawa ia meninggalkan empat CVE yang diketahui masih terbuka. v1.12.22 menyusul pada 2026-03-28 dan v1.13.0 daripada ethereumclassic/core-geth pada 2026-09-14 ([Audit keselamatan Core-Geth](https://ethereumclassic.com/build/clients/core-geth-security-audit)).
