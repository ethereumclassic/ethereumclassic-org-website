---
title: Soft Fork ของ DAO ถูกเสนอและล้มเลิก
summary: เมื่อ 2016-06-24 Geth 1.4.8 และ Parity 1.2.0 เปิดให้นักขุดโหวต soft fork เพื่ออายัดเงินของ DAO และหลังจากช่องโหว่ denial of service ปรากฏเมื่อ 2016-06-28 การโหวตก็ไม่ผ่านที่บล็อก 1,800,000
caption: นักขุดโหวตเรื่องอายัดเงิน DAO แล้วล้มเลิกเพราะช่องโหว่ DoS
translation: machine
---

เมื่อ 2016-06-24 Péter Szilágyi ประกาศ Geth 1.4.8 ชื่อรหัส "DAO Wars" และกล่าวว่า Parity 1.2.0 มีกลไกคล้ายกัน นักขุดที่เริ่ม Geth ด้วย `--dao-soft-fork` จะลด block gas limit ลง "เข้าหา Pi ล้าน" ส่วนที่เหลือคงไว้ที่ 4.7 ล้าน หากบล็อกตัดสินที่ 1800000 มี gas limit 4M หรือน้อยกว่า ไคลเอนต์ที่อัปเดตแล้วจะบล็อกธุรกรรม DAO ที่ปล่อยเงินออกสำหรับ DAO ทั้งหมด โดยเหลือบัญชีใน whitelist ไม่กี่บัญชีไว้เพื่อคืนเงิน ([Ethereum Foundation](https://blog.ethereum.org/2016/06/24/dao-wars-youre-voice-soft-fork-dilemma)) Coinfox อ้างคำพูดของผู้ใช้ Reddit คนหนึ่งว่า "ดูเป็นไปไม่ได้ที่สิ่งนี้จะผ่านการทดสอบอย่างเหมาะสมแล้ว" ([Coinfox](https://www.coinfox.info/news/5791-ethereum-launches-voting-on-the-dao-soft-fork-fix))

เมื่อ 2016-06-28 Tjaden Hess, River Keefer และ Emin Gün Sirer แสดงให้เห็นช่องทางโจมตีแบบ denial of service ภายใต้ fork นี้ ธุรกรรมที่แตะต้อง DAO "จะประมวลผลล้มเหลวแต่ไม่มีการเก็บ gas" ([Hacking, Distributed](https://hackingdistributed.com/2016/06/28/ethereum-soft-fork-dos-vector/)) ในวันเดียวกัน ประกาศเตือนความปลอดภัยโดย Felix Lange แจ้งให้นักขุดรัน geth 1.4.7 หรือ 1.4.8 โดยไม่ใช้แฟล็กดังกล่าว ([Ethereum Foundation](https://blog.ethereum.org/2016/06/28/security-alert-dos-vulnerability-in-the-soft-fork)) บล็อก 1,800,000 ซึ่งขุดเมื่อ 2016-06-30 16:38 UTC มี gas limit 4,712,388 fork จึงไม่ถูกเปิดใช้ ([Blockscout](https://etc.blockscout.com/block/1800000))

ไทม์ไลน์ของ ethereumclassic.org ระบุว่านักขุด "ตัดสินใจอย่างรวดเร็วว่าจะไม่ใช้" เหลือ "Hard Fork ที่เป็นข้อถกเถียง" เป็นทางเลือกที่เหลืออยู่ ([ethereumclassic.org](https://ethereumclassic.org/knowledge/history/)) ซึ่งกลายมาเป็น [[dao-fork]]
