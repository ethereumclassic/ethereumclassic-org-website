---
title: IOHK เปิดตัว Mantis อีกครั้ง
summary: เมื่อ 2020-12-09 IOHK ออก Mantis v3.2.1 และกระเป๋าเงิน Mantis ตัวใหม่ ซึ่งเป็นรีลีสสุดท้ายในสามรีลีสฟื้นฟูที่สร้างต้นแบบ checkpointing และ proto-treasury ให้ ETC
caption: ไคลเอนต์ Scala ของ IOHK กลับมาพร้อม checkpointing และคลังกลาง
translation: machine
---

[[iohk-mantis]] เผยแพร่ v3.2.1 เมื่อเวลา 10:56 UTC วันที่ 2020-12-09 ซึ่งเป็น "รีลีสที่สามจากชุดรีลีสฟื้นฟู Mantis สามระยะ ที่จะสร้างต้นแบบของ Treasury + Check-pointing สู่เครือข่าย ETC" ([GitHub](https://github.com/input-output-hk/mantis/releases/tag/v.3.2.1)) ระยะแรกคือ v3.0.0 ออกเมื่อ 2020-10-22 ([GitHub](https://github.com/input-output-hk/mantis/releases/tag/v3.0.0))

โพสต์ของ IOHK โดย Niamh Ahern ระบุรายการสิ่งที่ออกมา ได้แก่ ไคลเอนต์, [[mantis-wallet-wallet]] แบบ GUI สำหรับ mainnet, Sagano และ Mordor รวมถึง faucet และเอ็กซ์พลอเรอร์ และชี้ให้ผู้อ่านไปที่งานเปิดตัวบน Crowdcast ซึ่งมี "ปาฐกถาจาก Charles Hoskinson" โพสต์บรรยายถึง checkpointing ([[ecip-1097]]) ซึ่ง "หน่วยงานที่เชื่อถือได้สามารถเลือกบล็อกที่จะออก checkpoint" และ proto-treasury ([[ecip-1098]]) ([IOHK](https://iohk.io/en/blog/posts/2020/12/09/the-new-mantis-bringing-security-and-stability-to-the-ethereum-classic-ecosystem-1/))

> ข้อเสนอนี้กำหนดให้แบ่งรางวัลการขุดที่มีอยู่ 80% ให้นักขุด และ 20% ให้ smart contract ของ proto-treasury

ภายหลัง ECIP-1098 ถูกถอน ([[ecip-1098-withdrawn]]) ในปี 2025 [[chippr-robotics]] fork โค้ดมาเป็น [[fukuii]] ซึ่ง README ระบุว่า IOHK "สร้าง Mantis เป็นไคลเอนต์ภาษา Scala สำหรับเครือข่าย Ethereum Classic แล้วทิ้งมันไป" ([GitHub](https://github.com/chippr-robotics/fukuii))
