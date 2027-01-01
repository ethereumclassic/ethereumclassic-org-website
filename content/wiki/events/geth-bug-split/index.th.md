---
title: บั๊ก Geth ทำให้เชน ETC แยก
summary: เมื่อ 2021-09-03 บั๊กด้านฉันทามติของ go-ethereum ที่เคยทำให้ Ethereum แยกเชนเมื่อหนึ่งสัปดาห์ก่อน ได้ทำให้ Ethereum Classic แยกเชน โดยโหนด Core-Geth v1.12.0 ที่ยังไม่แพตช์และแฮชเรตราว 20% ไปอยู่บนเชนที่ผิด
aliases: [CVE-2021-39137]
caption: ช่องโหว่ Geth ทำให้โหนด Core-Geth ที่ยังไม่แพตช์ไปอยู่บนเชนส่วนน้อย
translation: machine
---

บั๊กหน่วยความจำเสียหายใน EVM ของ Geth คือ CVE-2021-39137 ทำให้โหนดที่มีช่องโหว่คำนวณ state root ของธุรกรรมที่สร้างขึ้นมาโดยเฉพาะได้ต่างออกไป บั๊กนี้ถูกใช้โจมตีบน Ethereum ที่บล็อก 13107518 ทำให้เกิดเชนส่วนน้อยแยกออกมา ([GitHub advisory](https://github.com/advisories/GHSA-9856-9gg9-qcmq)) เมื่อ 2021-08-27 ([AMBCrypto](https://ambcrypto.com/after-ethereum-it-was-ethereum-classics-turn-to-survive-the-geth-exploit/)) [[core-geth]] ออกการแก้ไขในวันเดียวกันในเวอร์ชัน v1.12.1 ซึ่ง "แก้ช่องโหว่ความปลอดภัยร้ายแรงสำหรับทุกเครือข่ายที่รองรับ" ([Core-Geth](https://github.com/etclabscore/core-geth/releases/tag/v1.12.1)) pull request ของการแก้ไขนี้ระบุว่าการเปลี่ยนแปลง "แก้ปัญหา EVM ที่ทำให้ mainnet แยก" ([Core-Geth](https://github.com/etclabscore/core-geth/pull/407))

เมื่อ 2021-09-03 การโจมตีมาถึง Ethereum Classic [[stevan-lohja]] เขียนว่า "แฮชเรตราว 20% ของ mainnet ETC หลุดออกไป" ซึ่งเขาเข้าใจว่าเป็นนักขุดและพูลขุดที่ใช้ Core-Geth v1.12.0 ที่ยังไม่แพตช์ ผู้ใช้ Core-Geth ต้องเปลี่ยนไปใช้ v1.12.1 ขึ้นไป ส่วนผู้ใช้ Hyperledger Besu ไม่ต้อง เพราะ "ช่องโหว่นี้เกิดเฉพาะกับดิสทริบิวชันของ Go-Ethereum" [[blockscout]], Ethercluster และ [[expedition-explorer]] ยังอยู่บนเชนที่ถูกต้อง และข้อความอัปเดตของโพสต์ระบุว่าเครือข่าย "ฟื้นตัวใน 48 ชั่วโมงนับจากที่มีการใช้ช่องโหว่ Geth" ([Stevan Lohja](https://medium.com/@stevanlohja/ethereum-classic-chain-split-announcement-sept-03-2021-e5168e752305)) การออกเหรียญรายวันลดลงเหลือ 20.3k ETC ต่ำสุดในรอบสองเดือน ([AMBCrypto](https://ambcrypto.com/after-ethereum-it-was-ethereum-classics-turn-to-survive-the-geth-exploit/))
