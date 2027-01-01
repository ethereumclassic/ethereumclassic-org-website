---
title: Kotti Testnet
summary: testnet แบบ Proof of Authority ชนิด Clique ของ Ethereum Classic ที่เลิกใช้งานแล้ว เปิดตัวในปี 2018 และถูกถอดจาก Core-Geth ในเดือนกรกฎาคม 2023
translation: machine
---

Kotti เปิดตัวในเดือนธันวาคม 2018 โดยเป็นส่วนหนึ่งของ Görli testnet initiative ([eth-classic/kotti](https://github.com/eth-classic/kotti)) ใช้ Proof of Authority แบบ Clique และได้รับการอธิบายว่าเป็นเครือข่าย PoA ข้ามไคลเอนต์แห่งแรกที่รองรับ EVM ([โพสต์เปิดตัว Mordor](https://ethereumclassic.org/blog/2019-10-04-mordor-testnet-launch)) เหรียญของมันคือ Kotti Ether (KOT)

hard fork ของ ETC ถูกเปิดใช้บน Kotti ควบคู่กับ [[mordor]] ก่อนขึ้น mainnet Core-Geth v1.12.4 กำหนด Mystique ไว้ที่บล็อก 5,578,000 บน Kotti ในเดือนมกราคม 2022 ([บันทึกรีลีส](https://github.com/etclabscore/core-geth/releases/tag/v1.12.4))

Core-Geth v1.12.13 ถอดการรองรับ Kotti เมื่อ 2023-07-07 ([รีลีส](https://github.com/etclabscore/core-geth/releases/tag/v1.12.13), [PR 552](https://github.com/etclabscore/core-geth/pull/552)) บันทึกรีลีสแนะนำให้ผู้ที่ยังซิงก์ Kotti อยู่ใช้ v1.12.12 หรือใช้ v1.12.13 พร้อมนำเข้า genesis ของ Kotti ทะเบียนเชน ethereum-lists ทำเครื่องหมายเชน 6 ว่าเลิกสนับสนุนแล้วและไม่มี RPC endpoint
