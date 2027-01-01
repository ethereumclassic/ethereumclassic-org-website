---
title: Besu เลิกรองรับ Ethereum Classic
summary: Besu 26.2.0 ซึ่งออกเมื่อ 2026-03-05 ถอดการรองรับ Ethereum Classic และ Mordor ออก หลังจาก 25.12.0 ประกาศเลิกสนับสนุนพร้อมกับ Proof of Work เมื่อ 2025-12-12
caption: Besu 26.2.0 ถอดการรองรับ Classic และ Mordor
translation: machine
---

เมื่อ 2024-09-24 ผู้ดูแล Besu ประกาศว่าฉันทามติแบบ Proof of Work "มีเป้าหมายจะถูกปรับให้กระชับและเลิกสนับสนุน" และแนะนำให้ผู้ที่ต้องการเก็บไว้ใช้ปลั๊กอิน แต่ "ไม่ได้ให้คำมั่นว่าจะสร้างปลั๊กอินเหล่านี้" ([LF Decentralized Trust](https://www.lfdecentralizedtrust.org/blog/sunsetting-tessera-and-simplifying-hyperledger-besu)) เมื่อ 2025-11-18 มี issue ฉบับหนึ่งวางแผนการถอด ETC mainnet (network ID 61) และ Mordor (network ID 7) โดยตั้งสมมติฐานว่า "ไม่มีผู้ใช้รายใดพึ่งพา Besu สำหรับเครือข่าย Ethereum Classic" ([issue 9460](https://github.com/besu-eth/besu/issues/9460)) รีลีส 25.12.0 ของ 2025-12-12 ระบุว่าการรองรับ Classic และ Mordor ถูกเลิกสนับสนุนแล้ว ([25.12.0](https://github.com/besu-eth/besu/releases/tag/25.12.0))

การถอดออกถูก merge เมื่อ 2026-02-09 ใน pull request 9671 ([PR 9671](https://github.com/besu-eth/besu/pull/9671)) Besu 26.2.0 ปล่อยการเปลี่ยนแปลงนี้เมื่อ 2026-03-05 โดยระบุไว้ในรายการ breaking changes ว่า "ถอดการรองรับ ETC Classic ใน Besu ออกแล้ว ซึ่งรวมถึง hardfork ทั้งหมดที่เกี่ยวกับ ETC ตลอดจน Mordor และ Spiral" ([26.2.0](https://github.com/besu-eth/besu/releases/tag/26.2.0)) Besu รองรับ ETC มาตั้งแต่ปี 2019 ([[besu-adds-etc]])

การรองรับ ETC สำหรับ Besu ดำเนินต่อใน [[besu-etc-plugin]] ซึ่งเป็นปลั๊กอินที่รีลีสเสถียรแรกคือ 26.6.1-etc ออกเมื่อ 2026-07-03 และสร้างบน Besu 26.6.1 ([besu-etc-plugin](https://github.com/besu-etc/besu-etc-plugin/releases/tag/26.6.1-etc))
