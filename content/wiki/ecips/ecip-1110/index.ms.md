---
title: Nyahaktifkan MESS (Modified Exponential Subjective Scoring)
summary: Mematikan MESS (ECBP-1100) dalam Core-Geth secara lalai pada blok 19,250,000, blok fork Spiral, selepas Ethereum beralih kepada proof of stake.
aliases: [ECIP-1110, ECBP-1110]
translation: machine
---

[[meowsbits]] menulis ECIP-1110 pada 2023-09-17. MESS ([[ecip-1100]]) ditambah pada 2020 sebagai pelindung sementara terhadap penyusunan semula yang dalam, pada masa hashrate Ethash Ethereum yang jauh lebih besar boleh dihalakan ke ETC. ECIP ini berhujah bahawa apabila Ethereum beralih kepada proof of stake pada September 2022, ETC memegang kira-kira 85% daripada baki hashrate yang serasi, jadi kos mengekalkan peraturan pemilihan rantaian yang subjektif melebihi risiko yang dilindunginya.

MESS dinyahaktifkan secara lalai pada blok 19,250,000 di mainnet, bersama [[spiral]], dan pada blok 10,400,000 di Mordor. [[core-geth]] v1.12.17 membawa perubahan itu bersama bendera pengatasan, `--override.ecbp1100-deactivate`. Core-Geth ialah satu-satunya klien yang melaksanakan MESS, jadi tiada klien lain memerlukan perubahan. ECIP-1100 ditandakan Replaced oleh ECIP ini, yang berstatus Active.
