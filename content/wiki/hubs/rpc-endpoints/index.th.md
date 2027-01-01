---
title: Endpoint สาธารณะ
summary: รายการ endpoint ของ Remote Procedure Call (RPC) ที่ใช้โต้ตอบกับ ETC ผ่าน MetaMask และแอปพลิเคชันอื่นๆ ได้
sections:
  - title: Endpoint สาธารณะ
translation: machine
---

endpoint ของ Remote Procedure Call (RPC) คือประตูสู่ Ethereum Classic ของคุณ ช่วยให้คุณสื่อสารและอ่านข้อมูลจากเชน ETC ได้ เพื่อให้ไม่ต้องไว้ใจผู้อื่นมากที่สุด คุณควรรัน[ไคลเอนต์ ETC](/clients/) ในเครื่องของคุณเอง ซึ่งโดยปกติจะมี endpoint ในเครื่องให้ใช้ที่ `http://localhost:8545`

นอกจากนี้ยังมี endpoint RPC สาธารณะของ Ethereum Classic ให้ใช้ ทั้งแบบให้บริการฟรีแก่ชุมชนและแบบสมัครสมาชิก เนื่องจากคุณสามารถลงนามและกระจายธุรกรรมในเครื่องได้ด้วยกระเป๋าเงินอย่าง [MetaMask](/using-metamask-with-etc/) คุณจึงใช้ endpoint สาธารณะได้โดยยังคงถือ private key ของคุณเอง

คุณสามารถใช้ URL เหล่านี้ทำธุรกรรมและ deploy ไปยัง ETC (หรือ testnet ของมัน) ได้โดยอัปเดตการตั้งค่ากระเป๋าเงินหรือเครื่องมือ deploy ของคุณ อย่าลืมเปลี่ยน Chain ID เป็น `61` สำหรับ mainnet ของ Ethereum Classic ด้วย

สำหรับข้อมูลเพิ่มเติมเกี่ยวกับเครือข่ายอื่นๆ ดูได้ที่ส่วน[เครือข่าย](/networks/)

**แนะนำให้เลือก endpoint RPC ของ ETC ที่มีการตรวจสอบแบบเรียลไทม์จาก [ChainList.org](https://chainlist.org/chain/61)**

[[openchainbench|OpenChainBench]] เผยแพร่ผลวัดค่าหน่วงเวลาแบบสดของ endpoint เหล่านี้ ([Ethereum Classic RPC](https://openchainbench.com/benchmarks/ethereum-classic-rpc))
