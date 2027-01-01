---
title: Pasaran Yuran Asas dengan Ganjaran Pelombong
summary: Pasaran yuran EIP-1559 untuk ETC yang membayar yuran asas kepada pelombong sepanjang blok berikutnya, tanpa pembakaran, tanpa perbendaharaan dan tanpa kontrak pintar.
aliases: [ECIP-1120]
translation: machine
---

[[istora-mandiri]] dan [[diego-ll]] mencipta ECIP-1120 pada 2025-12-04, dan ia digabungkan ke dalam repo ECIPs sebagai Draft pada 2026-01-12 melalui [pull request 547](https://github.com/ethereumclassic/ECIPs/pull/547). Ia menerima pakai pasaran yuran asas EIP-1559 daripada [[london]], dengan transaksi Type 2 secara pilihan dan opcode BASEFEE, manakala transaksi lama terus berfungsi.

Daripada membakar yuran asas, setiap blok membayar pelombongnya sebahagian daripada yuran asas yang dikutip sepanjang satu tetingkap blok terdahulu. Ini ialah satu bentuk pelicinan yang diterangkan oleh Tim Roughgarden dalam analisisnya tentang EIP-1559. Pelombong masih menerima subsidi blok [[ecip-1017]] dan yuran keutamaan.

Parameter sementara ialah sasaran gas 8,000,000, yuran asas permulaan 1 gwei, pengganda keanjalan 4 (siling gas 32,000,000), dan tinjauan ke belakang 64 blok dengan taburan seragam. ECIP ini menyatakan bahawa nilai-nilai ini memerlukan pelaksanaan klien dan pengujian sebelum dimuktamadkan, dan penyelidikannya dijejaki di [ecip1120.dev](https://ecip1120.dev). Ia dikemukakan sebagai alternatif kepada model perbendaharaan [[ecip-1111]].
