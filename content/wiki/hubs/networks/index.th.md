---
title: เครือข่าย
summary: mainnet ของ Ethereum Classic, testnet Mordor และ testnet ที่มีมาก่อน พร้อม chain ID และวิธีรันเครือข่ายส่วนตัวของคุณเองสำหรับการพัฒนา
sections:
  - title: เครือข่ายที่ใช้งานอยู่
  - title: Testnet ที่เลิกใช้งาน
translation: machine
---

Ethereum Classic มี mainnet หนึ่งเครือข่าย ใช้ chain ID 61 และมี testnet สาธารณะหนึ่งเครือข่ายคือ [[mordor]] ใช้ chain ID 63 Mordor ขุดด้วย Etchash เช่นเดียวกับ mainnet และได้รับการอัปเกรดทุกครั้งก่อน mainnet จึงเป็นที่สำหรับทดลองสัญญาแบบสาธารณะก่อนใช้งานจริง เหรียญของเครือข่ายนี้ไม่มีมูลค่า ได้มาจาก faucet หรือจากการขุดเองด้วยคำสั่ง `geth --mordor --mine` ใน Core-Geth

สำหรับงานพัฒนาในแต่ละวัน testnet สาธารณะนั้นช้าเกินไป เชนส่วนตัวบนเครื่องของคุณเองจะขุดบล็อกทันทีที่คุณส่งธุรกรรม และลบทิ้งแล้วเริ่มใหม่ได้ในไม่กี่วินาที [[local-devnet]] แสดงวิธีรันเชนแบบนี้ด้วย Core-Geth หรือโปรแกรมจำลองในเครื่อง โดยตั้งค่าให้ใช้กฎ EVM เดียวกับ mainnet

ETC รักษา EVM ให้สอดคล้องกับของ Ethereum ยกเว้นกรณีขอบเล็กน้อยบางกรณี สัญญาที่ทำงานได้บน testnet ของ Ethereum จึงทำงานแบบเดียวกันบน ETC ความต่างจะปรากฏในจุดที่ ETC ยังไม่ได้นำการอัปเกรดของ Ethereum มาใช้ ควรทดสอบบน Mordor ก่อนปล่อยขึ้น mainnet เพื่อตรวจจับจุดเหล่านั้น

ก่อนมี Mordor ETC เคยมี testnet หลายเครือข่ายพร้อมกัน Mordor เปิดตัวเมื่อ 2019-10-04 เพื่อแทนที่ Morden, Kensington และ Nazgul ([โพสต์เปิดตัว](/blog/2019-10-04-mordor-testnet-launch/)) ส่วน Kotti ซึ่งเป็นเครือข่ายแบบ proof-of-authority ทำงานควบคู่กันไปจนถึงปี 2023

หาก faucet ใช้งานไม่ได้ ให้ขอเงินทุน testnet ในห้อง dev-general ของ [Discord](/channels/) Ethereum Classic [[chainlist|Chainlist]] จะเพิ่ม Mordor ลงในกระเป๋าเงิน web3 พร้อม endpoint RPC และ explorer ([Mordor บน Chainlist](https://chainlist.org/chain/63))
