---
title: การโจมตี bootnode บีบให้ต้องออกแพตช์ฉุกเฉินของ Core-Geth
summary: เมื่อ 2026-03-18 Core-Geth v1.12.21 (Aegis) ออกมาเป็นแพตช์ฉุกเฉินรับมือการโจมตีที่ทำให้ bootnode ของ ETC ล่มวนซ้ำ ผ่าน ECIES handshake ที่ผิดรูปแบบ
caption: Core-Geth v1.12.21 แก้การโจมตีที่ทำให้ bootnode ล่มวนซ้ำ
translation: machine
---

[[core-geth]] v1.12.21 ชื่อ Aegis เผยแพร่เมื่อ 2026-03-18 เวลา 23:26 UTC ในฐานะ "แพตช์ฉุกเฉินเพื่อรับมือการโจมตีที่กำลังเกิดขึ้นต่อ bootnode ของ Ethereum Classic" ทราฟฟิก P2P ที่เป็นอันตรายอาศัยช่องโหว่จากการไม่ตรวจสอบข้อมูลขาเข้าในเส้นทาง ECIES handshake "ทำให้โหนดล่มวนซ้ำเมื่อรีสตาร์ต" รีลีสนี้ cherry-pick การแก้ไขสามรายการจาก go-ethereum ต้นน้ำ ได้แก่ การแก้ความยาวขั้นต่ำของ ciphertext การตรวจว่า public key ของอีกฝั่งอยู่บนเส้นโค้งที่ถูกต้อง และการจำกัดข้อความ RLPx handshake ไว้ที่ 2 KB ไม่มีการเปลี่ยนแปลงด้านฉันทามติ ([Aegis](https://github.com/etclabscore/core-geth/releases/tag/v1.12.21))

รีลีสก่อนหน้าคือ v1.12.20 ออกเมื่อ 2024-06-10 ([Prophasis](https://github.com/etclabscore/core-geth/releases/tag/v1.12.20)) go-ethereum ได้เผยแพร่ประกาศเตือนเรื่องการล่มดังกล่าว (CVE-2026-22862) เมื่อ 2026-01-13 และเรื่องช่องโหว่ invalid-curve (CVE-2026-26315) เมื่อ 2026-02-18 ([GHSA-mr7q-c9w9-wh4h](https://github.com/advisories/GHSA-mr7q-c9w9-wh4h), [GHSA-m6j8-rg6r-7mv8](https://github.com/advisories/GHSA-m6j8-rg6r-7mv8))

หน้าตรวจสอบความปลอดภัยของ ethereumclassic.com ระบุว่าสายรีลีสนี้ "ขาดการบำรุงรักษาด้านความปลอดภัยมา 21 เดือน" ผู้ดูแลจาก etclabscore ตัดรีลีส v1.12.21 ราวห้าชั่วโมงหลังได้รับรายงานการโจมตี จากการแก้ไขที่นักพัฒนาหลักของ ETC เปิดเผยให้ทราบเป็นการส่วนตัว และรีลีสนั้นยังเหลือ CVE ที่เป็นที่รู้กันอีกสี่รายการที่ยังไม่ได้แก้ ต่อมา v1.12.22 ออกเมื่อ 2026-03-28 และ v1.13.0 จาก ethereumclassic/core-geth ออกเมื่อ 2026-09-14 ([Core-Geth security audits](https://ethereumclassic.com/build/clients/core-geth-security-audit))
