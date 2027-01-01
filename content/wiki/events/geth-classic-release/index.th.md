---
title: เปิดตัว Geth Classic
summary: เมื่อ 2026-07-04 Geth Classic v1.17.3-etc.1 ออกมาเป็นรีลีสเสถียรแรกของไคลเอนต์ ETC ตัวใหม่ ซึ่งสร้างเป็นฟอร์ก Proof of Work ของ go-ethereum ต้นน้ำ โดยแก้ไขเท่าที่จำเป็นน้อยที่สุด
aliases: [Geth Classic v1.17.3-etc.1]
caption: ไคลเอนต์ ETC ตัวใหม่ที่ fork จาก go-ethereum ต้นน้ำ
translation: machine
---

[[geth-classic]] v1.17.3-etc.1 เผยแพร่เมื่อ 2026-07-04 เวลา 22:35 UTC เป็นรีลีสแรกของโครงการที่ไม่ได้ติดป้าย pre-release โดยก่อนหน้านั้นมี pre-release v1.16.8-etc.1 ออกมาเมื่อ 2026-03-31 และ v1.17.4-etc.1 ตามมาเมื่อ 2026-08-02 ([รีลีส](https://github.com/go-ethereum-classic/go-ethereum-classic/releases))

[[diego-ll]] นำเสนอไคลเอนต์ตัวนี้ใน [[community-call-55]] เมื่อ 2026-06-26 เขาอธิบายว่าเป็นฟอร์กใหม่จาก go-ethereum ต้นน้ำ มี commit "ราวเก้ารายการ" วางทับบนรีลีสที่เลือก เพื่อนำ Proof of Work และส่วนเฉพาะของ ETC กลับเข้ามา เช่น นโยบายการเงินและบล็อกเปิดใช้ hard fork โดยยึด [[core-geth]] เป็นแหล่งอ้างอิงหลัก โค้ด Proof of Work ที่ go-ethereum ลบออกหลัง The Merge ต้องนำกลับมาปรับให้คอมไพล์กับสถาปัตยกรรมสมัยใหม่ได้ เขากล่าวว่าในระยะยาว core-geth อาจถูกยุติเพื่อให้ Geth Classic มาแทน แต่เขาจะยังดูแล core-geth ต่อไปและจะไม่บังคับให้ใครย้าย การย้ายฐานข้อมูลทางเดียวจาก core-geth ไปยัง Geth Classic กำลังอยู่ระหว่างทดสอบ ([Community Call 55](https://github.com/ethereumclassic/community-calls/blob/main/calls/20260626_055.md))
