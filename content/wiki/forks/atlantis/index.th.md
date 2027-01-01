---
title: Atlantis
summary: การอัปเกรด ETC เมื่อ 2019-09-12 ที่บล็อก 8,772,000 ซึ่งเพิ่มการเปลี่ยนแปลงของ Spurious Dragon และ Byzantium เช่น REVERT, STATICCALL และรหัสสถานะใน receipt
caption: นำการเปลี่ยนแปลง EVM ของ Byzantium เข้ามา
translation: machine
---

Atlantis นำการเปลี่ยนแปลงของ Spurious Dragon และ Byzantium จาก Ethereum ที่ยังค้างอยู่เข้ามาสู่ Ethereum Classic โดยเปิดใช้งานที่บล็อก 8,772,000 เมื่อ 2019-09-12 ตามที่ระบุไว้ใน [[ecip-1054]] โดย meowsbits

การอัปเกรดนี้เปิดใช้ EIP สิบรายการ จาก Spurious Dragon ได้แก่ การล้าง state trie (EIP-161) และการจำกัดขนาดโค้ดของสัญญา (EIP-170) จาก Byzantium ได้แก่ opcode `REVERT`, `RETURNDATASIZE`, `RETURNDATACOPY` และ `STATICCALL`, precompile `alt_bn128` และการยกกำลังแบบมอดุลาร์, รหัสสถานะธุรกรรมใน receipt (EIP-658) และการปรับความยากที่นับรวม uncle (EIP-100)

ฟีเจอร์ของ Constantinople ถูกตั้งใจเว้นไว้เพื่อให้ทดสอบการเปลี่ยนแปลงเหล่านี้ได้โดยลำพัง ฟีเจอร์เหล่านั้นตามมาใน [[agharta]] ก่อนขึ้น mainnet นั้น Atlantis ได้ทำงานบน [[kensington|Kensington]] ที่บล็อก 100, [[kotti]] ที่ 716,617 และ [[morden|Morden Classic]] ที่ 4,729,274 ในเดือนมิถุนายนและกรกฎาคม 2019

ประกาศ: [Atlantis Hard Fork Upgrade](/blog/2019-09-12-atlantis-hard-fork-upgrade/)
