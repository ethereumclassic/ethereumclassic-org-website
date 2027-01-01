---
title: Hyperledger Besu เพิ่มการรองรับ ETC
summary: ระหว่าง 2019-11-08 ถึง 2019-11-15 Hyperledger Besu ได้ merge pull request สี่รายการจาก ChainSafe สำหรับ Ethereum Classic ซึ่งออกมาใน Besu 1.3.5 เมื่อ 2019-11-20
caption: ไคลเอนต์ภาษา Java รับการรองรับ ETC จาก ChainSafe
translation: machine
---

เมื่อ 2019-09-10 [[bob-summerwill]] ประกาศว่า [[etc-cooperative]] กำลัง "ให้ทุน ChainSafe เพื่อพัฒนาการรองรับ Ethereum Classic ในโค้ดเบสของ Hyperledger Besu" ([Bob Summerwill](https://medium.com/@bobsummerwill/etc-support-in-hyperledger-besu-d70551830a24)) โค้ดมาจาก Edward Mack บนบรานช์ของ [[chainsafe]] PR 176 ซึ่ง merge เมื่อ 2019-11-08 ได้เพิ่ม "การอ่าน config สำหรับเครือข่าย classic และเครือข่ายทดสอบ kotti" และตัวตรวจสอบ peer สำหรับบล็อก DAO fork ([PR 176](https://github.com/besu-eth/besu/pull/176)) จากนั้นจึงเป็น fork ของ ETC โดย [[die-hard|DieHard]] (ECIP-1010 และ ECIP-1015) ถูก merge เมื่อ 2019-11-12 ([PR 177](https://github.com/besu-eth/besu/pull/177)) [[gotham]] พร้อมนโยบายการเงิน ECIP-1017 เมื่อ 2019-11-13 ([PR 178](https://github.com/besu-eth/besu/pull/178)) และ [[atlantis]] เมื่อ 2019-11-15 ([PR 179](https://github.com/besu-eth/besu/pull/179))

Besu 1.3.5 ซึ่งเผยแพร่เมื่อ 2019-11-20 ระบุทั้งสี่รายการพร้อมข้อความ "ขอบคุณ edwardmack" ([release](https://github.com/besu-eth/besu/releases/tag/1.3.5)) ต่อมา [[donald-mcintyre]] เขียนว่า "ETC Cooperative ให้ทุนสนับสนุนการรวมการรองรับ ETC เข้าสู่ซอฟต์แวร์ Hyperledger Besu ตัวหลัก จึงไม่ใช่เวอร์ชันปลายน้ำของตัวหลักอย่างที่ Core Geth เป็น" ([ethereumclassic.org](https://ethereumclassic.org/blog/2023-01-10-hyperledger-besu-explained))
