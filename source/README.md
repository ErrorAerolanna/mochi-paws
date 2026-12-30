# MOCHI PAWS 0.19.0 — Seasonal Events, Trading Market & Pet Competition

[เล่นเว็บหลัก](https://mochi-paws-27-k7m9.pluckytern2048.chatgpt.site)

เล่น → เทศกาล เพื่อสะสม 3 ตราและรับสัตว์ประจำฤดู เล่น → แข่งขัน เพื่อวิ่งและประกวดกับกรรมการในเกม คะแนนที่เลือกส่งแสดงในอันดับรายวัน ระบบใช้คะแนนจากเครื่องผู้เล่น

ตลาดใช้เซฟคลาวด์ที่ซิงก์ล่าสุด แลก 1 ต่อ 1 คำเสนอหมดอายุใน 24 ชั่วโมงหรือเมื่อเจ้าของอัปเดตเซฟคลาวด์ สัตว์ที่แลกจะเริ่มชื่อ ความทรงจำ ความสัมพันธ์ และงานใหม่

เมือง → ภารกิจ เพื่อสำรวจเมืองด้วยจอย ลูกศร หรือ WASD แล้วเก็บตรารายวัน เปิดพบเพื่อนเพื่อแชร์ตำแหน่งในเกมและอีโมจิกับเพื่อนที่ตอบรับกันแล้ว

สมุด → จับคู่และสายตระกูล เพื่อจับคู่สัตว์โตเต็มวัยที่เคยเล่นด้วยกันอย่างน้อย 2 ครั้ง และรับลูกจากบ้านอนุบาล

เข้าเมือง → ศูนย์งาน เพื่อเลือกอาชีพ เริ่มกะ และรับค่าจ้างเมื่อจบงาน
เวอร์ชันนี้รวม DNA บ้าน 3D ครอบครัว และ Mochi Town

The repository root serves the static web edition. The online services and cloud saves require the hosted game and its authenticated backend. Browser saves are specific to each origin.

## Development

Run `npm ci`, `npm test` and `npm run build` in `source/` with Node.js 24 and Bash. The build writes the browser client to `source/client/` and the worker bundle to `source/dist/server/`. Copy the built client contents to the repository root for static hosting.

The worker uses an authenticated gateway, a DB binding and migrations under `source/drizzle/`. Only trust identity headers set by the hosting gateway. No production data or hosting credentials are included.
