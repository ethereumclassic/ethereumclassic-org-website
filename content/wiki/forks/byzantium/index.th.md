---
summary: การอัปเกรดของ Ethereum ในปี 2017 ที่เพิ่ม REVERT, STATICCALL และ precompile สำหรับ zk โดย ETC รับการเปลี่ยนแปลงด้าน EVM ไปใน Atlantis ในปี 2019 โดยไม่รวมการเลื่อน bomb และการลดรางวัล
caption: REVERT, STATICCALL และ precompile สำหรับ zk-SNARK
translation: machine
---

Byzantium เปิดใช้งานบน Ethereum ที่บล็อก 4,370,000 เมื่อ 2017-10-16 โดยเพิ่ม opcode `REVERT`, `RETURNDATASIZE`, `RETURNDATACOPY` และ `STATICCALL` เพิ่ม precompile สำหรับการคำนวณบนเส้นโค้ง `alt_bn128` และการยกกำลังแบบมอดุลาร์ เพิ่มรหัสสถานะ (status code) ในใบเสร็จธุรกรรม (receipt) และสูตรความยากที่นับรวม uncle ด้วย ส่วน EIP-649 เลื่อน difficulty bomb ออกไปและลดรางวัลบล็อกจาก 5 เหลือ 3 ETH

Ethereum Classic รับการเปลี่ยนแปลงด้าน EVM และ receipt รวมถึง EIP-100 มาใช้ใน [[atlantis]] ที่บล็อก 8,772,000 เมื่อ 2019-09-12 ([[ecip-1054]]) โดยไม่ได้รวม EIP-649 ไว้ด้วย เพราะ ETC ได้ถอด bomb ออกไปแล้วใน [[defuse-difficulty-bomb]] และกำหนดรางวัลภายใต้ [[ecip-1017]]
