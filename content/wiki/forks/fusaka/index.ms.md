---
summary: Naik taraf Ethereum pada 2025-12-03 yang menambah PeerDAS, had gas transaksi dan opcode CLZ. Draf ECIP-1121 menyenaraikan EIP pelaksanaannya untuk ETC, tanpa blob.
caption: Nod mengambil sampel data blob dan bukannya memuat turun kesemuanya.
translation: machine
---

Fusaka (Fulu di lapisan konsensus, Osaka di lapisan pelaksanaan) diaktifkan di Ethereum pada blok 23,935,694 pada 2025-12-03 pada 21:49 UTC. EIP-7607 menyenaraikan perubahannya. Yang utama ialah PeerDAS (EIP-7594), di mana nod mengambil sampel data blob dan bukannya memuat turun kesemuanya. Yang lain termasuk had gas setiap transaksi sebanyak 2^24 (EIP-7825), had dan kos gas yang lebih tinggi untuk `MODEXP` (EIP-7823, EIP-7883), had saiz blok 10 MiB (EIP-7934), opcode `CLZ` (EIP-7939) dan precompile secp256r1 (EIP-7951).

Ethereum Classic belum mengaktifkan Fusaka. [[ecip-1121]], Draf untuk naik taraf [[olympia]] yang dicadangkan, menyenaraikan EIP-7825, EIP-7883, EIP-7910, EIP-7934, EIP-7935, EIP-7939 dan EIP-7951 untuk klien ETC. Ia menangguhkan EIP blob, mengecualikan EIP-7917 kerana berkaitan beacon dan mengecualikan eth/69 (EIP-7642) kerana ia menggugurkan jumlah kesukaran. Ia tidak menetapkan blok pengaktifan.
