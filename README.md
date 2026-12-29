# MOCHI PAWS 0.14.0 — Jobs & Economy

[เล่นเว็บหลัก](https://mochi-paws-27-k7m9.pluckytern2048.chatgpt.site)

เข้าเมือง → ศูนย์งาน เพื่อเลือกอาชีพ เริ่มกะ และรับค่าจ้างเมื่อจบงาน
เวอร์ชันนี้รวม DNA บ้าน 3D ครอบครัว และ Mochi Town

The repository root serves the static web edition. The online services and cloud saves require the hosted game and its authenticated backend. Browser saves are specific to each origin.

## Development

Run `npm ci`, `npm test` and `npm run build` in `source/` with Node.js 24 and Bash. The build writes the browser client to `source/client/` and the worker bundle to `source/dist/server/`. Copy the built client contents to the repository root for static hosting.

The worker uses an authenticated gateway, a DB binding and migrations under `source/drizzle/`. Only trust identity headers set by the hosting gateway. No production data or hosting credentials are included.
