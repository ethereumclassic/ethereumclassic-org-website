---
title: การปรับข้อกำหนดไคลเอนต์ชั้น execution ให้สอดคล้องกัน (Olympia Hardfork)
summary: ฉบับร่างรายการ EIP ชั้น execution ของ Cancun, Prague และ Osaka ที่ไคลเอนต์ ETC จะรับมาใช้ โดยไม่รวมการเปลี่ยนแปลงด้านตลาดค่าธรรมเนียม blob และ proof of stake
translation: machine
---

ECIP-1121 สร้างขึ้นเมื่อ 2025-12-14 โดยระบุ "Ethereum Classic Community" เป็นผู้เขียน และเรียกตนเองว่าเป็นกรอบปิดท้ายฝั่งชั้น execution ของชุดตัวเลือก Olympia คือ ECIP 1111 ถึง 1120

ระบุ EIP จากการอัปเกรด [[cancun]], [[prague]] และ [[fusaka]] ของ Ethereum ที่ไม่ต้องอาศัย proof of stake หรือ blob ในจำนวนนี้มี transient storage (EIP-1153) MCOPY (EIP-5656) การเปลี่ยน SELFDESTRUCT ใน EIP-6780 precompile ของ BLS12-381 และ secp256r1 (EIP-2537, EIP-7951) ธุรกรรม set-code (EIP-7702) แฮชของบล็อกในอดีตที่เก็บในสถานะ (EIP-2935) opcode CLZ (EIP-7939) และเมธอด RPC eth_config (EIP-7910) ส่วน EIP ด้าน blob เช่น EIP-4844 ถูกเลื่อนออกไป EIP ของ beacon chain ถูกตัดออก และ EIP-1559 กับ EIP-3198 ปล่อยให้เป็นเรื่องของ ECIP ด้านตลาดค่าธรรมเนียม

โพสต์เรื่องตลาดค่าธรรมเนียมเมื่อ 2026-03-30 บนบล็อกของ ETC บรรยายว่า "broadly non-controversial" (โดยรวมไม่เป็นที่ถกเถียง) และเดินหน้าได้แยกจากการถกเถียงเรื่องคลังกลาง บล็อกเปิดใช้ยังไม่กำหนด (TBD) และเป็นฉบับร่าง (Draft) [[ecip-1130]] ครอบคลุมเรื่องใกล้เคียงกันด้วยชุดที่แคบกว่า
