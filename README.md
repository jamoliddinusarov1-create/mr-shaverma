# Mr. Shaverma — sayt

Termizdagi Mr. Shaverma uchun bir sahifali tez sayt. Unda menyu, qo'ng'iroq, Telegram, WhatsApp, Yandex xarita va Instagram bor.

## Papkalar

| Papka | Nima uchun |
|---|---|
| `sayt/` | **Serverga shu papka ichidagi fayllar yuklanadi.** Tayyor, siqilgan sayt |
| `manba/` | Tahrirlash uchun asl fayllar va yig'uvchi skript |
| `manba/src/config.js` | **Narx, gramm, rasm, telefon, manzil — hammasi shu faylda** |
| `manba/src/template.html` | Sahifa tuzilishi (matnlar, bo'limlar) |
| `manba/src/style.css` | Ranglar va dizayn |
| `manba/src/app.js` | Brauzerdagi kichik skript (tablar, "ochiq/yopiq", xarita) |
| `manba/src/images/menu/` | Taomlar suratlari (hozircha Wikimedia Commons'dan olingan namunalar) |
| `manba/src/credits.json` | Namuna suratlarning mualliflari va litsenziyalari |
| `manba/chizilgan-rasmlar/` | Avvalgi chizilgan (multfilm uslubidagi) rasmlar, zaxira sifatida |

## Narx yoki rasmni o'zgartirish

1. Kompyuterga [Node.js](https://nodejs.org) o'rnating (bir marta).
2. `manba/src/config.js` faylini oching va kerakli narx, gramm yoki matnni o'zgartiring.
3. Haqiqiy suratni `manba/src/images/` papkasiga qo'ying, masalan `klassik.jpg`. `config.js` da shu taomning `img:` qatorini `img: "images/klassik.jpg"` deb yozing.
   Rasm eni taxminan 800 px, hajmi 150 KB dan kichik bo'lsin. `.webp` formati eng yaxshisi.
4. `manba` papkasida terminalni ochib, quyidagilarni ishga tushiring:
   ```
   npm install        (faqat birinchi marta)
   npm run build
   ```
5. Yangilangan `sayt/` papkasini serverga qayta yuklang.

Telegram username'ingiz bo'lsa, `config.js` dagi `telegram:` qatorini `"https://t.me/USERNAME"` ga almashtiring.

## Namuna suratlar haqida (muhim)

- Menyudagi 15 ta surat sizning taomlaringiz emas. Ular **Wikimedia Commons**dan olingan, bepul ishlatish mumkin bo'lgan namunalar.
- Ular ichida sizning taomingizga eng o'xshashlari tanlangan.
- Ko'pchilik suratlarning litsenziyasi (CC BY, CC BY-SA) muallifni ko'rsatishni talab qiladi. Shuning uchun saytning eng pastida **"📷 Rasmlar manbasi"** bo'limi bor. Mualliflar ro'yxati `manba/src/credits.json` faylida.
- Mijozlar "rasmdagidek" taom kutadi, shuning uchun imkon qadar tezroq **o'z taomlaringizni suratga olib** almashtiring:
  1. Suratni `manba/src/images/menu/` papkasiga eski nom bilan qo'ying, masalan `burger.webp`. Yoki yangi nom bilan qo'yib, `config.js` dagi `img:` qatorini o'zgartiring.
  2. Suratning eni va bo'yi 4:3 nisbatda bo'lsin, masalan 640×480 yoki 800×600 piksel.
  3. `npm run build` ni ishga tushiring. Almashtirilgan surat "Rasmlar manbasi" ro'yxatidan avtomatik o'chadi, agar fayl nomini o'zgartirgan bo'lsangiz. Eski nom bilan qo'ysangiz, `credits.json` dan o'sha qatorni qo'lda o'chiring.
  4. Hamma suratlar o'zingizniki bo'lganda, ro'yxat butunlay yo'qoladi.

## Serverga yuklash

**Eng oson va bepul usul: Cloudflare Pages yoki Netlify.**
- Netlify: https://app.netlify.com/drop sahifasiga `sayt` papkasini sudrab tashlang. Sayt bir daqiqada ochiladi.
- Cloudflare Pages: "Create project → Direct upload" bo'limiga `sayt` papkasini yuklang.
- Ikkalasi ham bepul SSL (https) beradi va saytni butun dunyodagi serverlardan tarqatadi.
- Kesh sozlamalari `_headers` faylida tayyor turibdi.

**Oddiy hosting (cPanel / Apache):** `sayt` papkasining ichidagi barcha fayllarni `public_html` ga yuklang. Siqish va kesh sozlamalari `.htaccess` faylida tayyor.

**Domen ulangandan keyin:** `config.js` dagi `url:` qatoriga haqiqiy domenni yozing (masalan `https://mrshaverma.uz/`) va `npm run build` ni qayta ishga tushiring. Bu Google, Yandex va ijtimoiy tarmoqlar uchun kerak.

## Tezlik (Google Lighthouse sinovi)

| | Tezlik | Qulaylik | Amaliyot | SEO |
|---|---|---|---|---|
| Telefon | 98 | 95 | 100 | 100 |
| Kompyuter | 100 | 95 | 100 | 100 |

- Sahifa siqilgan holda 12 KB, butun sayt rasmlar bilan taxminan 890 KB.
- Menyu suratlari faqat ko'rinish maydoniga yaqinlashganda yuklanadi.
- Shriftlar saytning o'zida turadi.
- Yandex xarita foydalanuvchi pastga, xaritaga yetganda yuklanadi.
- Menyu oldindan HTML'ga yozilgan, shuning uchun Google va Yandex uni o'qiy oladi.

## Muhim

- **Gramm, uzunlik va taom tarkibi taxminiy yozilgan.** Haqiqiysiga almashtiring.
- Yandex xaritadagi belgi koordinatalar bo'yicha qo'yilgan: 37.237854, 67.277850.
