---
summary: การอัปเกรดครั้งถัดไปของ Ethereum กำหนดใช้บน mainnet เมื่อ 2027-01-26 โดยจะมีการแยกผู้เสนอกับผู้สร้างบล็อกในระดับโปรโตคอล (enshrined proposer-builder separation) และ access list ระดับบล็อก
caption: กำหนดไว้ 2027-01-26 โดยย้ายการสร้างบล็อกเข้ามาไว้ในโปรโตคอล
translation: machine
---

Glamsterdam รวมการอัปเกรด execution layer ชื่อ Amsterdam กับการอัปเกรด consensus layer ชื่อ Gloas เข้าด้วยกัน ติดตามได้ใน EIP-7773 การเปลี่ยนแปลงหลักสองอย่างคือ enshrined proposer-builder separation (EIP-7732) และ access list ระดับบล็อก (EIP-7928) รายการที่กำหนดไว้ยังมีการปรับราคา gas เช่น EIP-8037

การอัปเกรดนี้เปิดใช้บน Sepolia เมื่อ 2026-10-06 เวลา 13:53 UTC ส่วนการเปิดใช้บน Hoodi ที่วางแผนไว้เมื่อ 2026-10-26 ถูกเลื่อนออกไปเมื่อ 2026-10-22 เพื่อให้นักพัฒนาศึกษาว่า EIP-8037 มีปฏิสัมพันธ์กับสัญญาที่ deploy แล้วอย่างไร จากนั้นกำหนดใหม่เป็น 2026-12-15 เวลา 19:12 UTC โดยไม่เปลี่ยนแปลงโปรโตคอล เมื่อ 2026-12-29 Ethereum Foundation แจ้งวันที่สำหรับ mainnet ว่าเป็น 2027-01-26

บน Ethereum Classic [[ecip-1133|ECIP-1133]] ซึ่งยังเป็นฉบับร่าง (Draft) จะนำ EIP ของ execution layer แปดรายการจากการอัปเกรดนี้มาใช้ร่วมกับ [[stinger]] เพราะ frame transaction ต้องพึ่งพา EIP เหล่านั้น
