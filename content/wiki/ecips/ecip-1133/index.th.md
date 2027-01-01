---
title: Fork 2 (Stinger) Frame Transaction และการอัปเกรดโปรโตคอล
summary: Meta ECIP ฉบับร่างของ hard fork Stinger ซึ่งเพิ่ม frame transaction และ EIP ที่ต้องใช้ เพื่อให้บัญชีบน ETC ย้ายไปใช้ลายเซ็นแบบ post-quantum ได้
translation: machine
---

[[cody-burns]], [[diego-ll]] และ [[istora-mandiri]] สร้าง ECIP-1133 เมื่อ 2026-12-05 กำหนด hard fork [[stinger]] ซึ่งนำ EIP-8141 หรือ frame transaction มาสู่ ETC ในรูปแบบเดียวกับที่ Ethereum เปิดใช้ใน [[hegota]]

ใน frame transaction โค้ดของบัญชีเองหรือตัวตรวจสอบในโปรโตคอลเป็นผู้อนุมัติธุรกรรม EIP-8141 กำหนดตัวตรวจสอบสองตัว คือ secp256k1 และรูปแบบ post-quantum ชื่อ leanSPHINCS ส่วน EIP-7851 ให้บัญชีปิดกุญแจ ECDSA ของตนได้ และการเปลี่ยนนี้ย้อนกลับไม่ได้

EIP อีกสิบรายการคือ EIP-2780, EIP-7623, EIP-7708, EIP-7778, EIP-7825, EIP-7928, EIP-7976, EIP-8037, EIP-8038 และ EIP-8246 โดยแปดรายการมาจากการอัปเกรด Amsterdam ของ Ethereum ซึ่งเป็นส่วนหนึ่งของ [[glamsterdam]]

fork นี้ต้องอาศัย [[ecip-1132|ECIP-1132]] และ [[ecip-1131|ECIP-1131]] ผู้เขียนคาดว่าข้อกำหนดจะเปลี่ยนแปลงก่อนพ้นสถานะ Draft เพราะฉบับร่างของ Ethereum ที่อ้างอิงอยู่ยังเปลี่ยนอยู่ บล็อกเปิดใช้บน Mordor และ mainnet ยังไม่กำหนด (TBD)
