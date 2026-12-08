# AnimeFan — anime, multfilm va kinolar

Anime, multfilm va kinolarni onlayn ko'rish uchun sayt.

## Imkoniyatlar
- Bo'limlar: Bosh sahifa, Anime (rus tilida ovozli), **Subtitrli** (`#/subtitr` — yaponcha ovoz + ruscha subtitr, alohida bo'lim), Katalog + qidiruv
- Subtitrli anime `js/data.js` da `sub: true` belgisi bilan yoziladi — shunda ular asosiy anime ro'yxatiga aralashmaydi
- Sayt tili: o'zbekcha / ruscha (tepadagi UZ/RU tugmasi), matnlar `js/i18n.js`, ruscha tavsiflar `js/data-ru.js`
- Sozlamalar (⚙): til, tungi/kunduzgi mavzu, kartochka o'lchami, bolalar rejimi (16+/18+ yashirish), keyingi qismga avtomatik o'tish
- Ko'rish tarixi, ulashish (Telegram), oldingi/keyingi qism tugmalari, qidiruv tavsiyalari ("/" tugmasi)
- Reyting (1–10 yulduz) va izohlar (spoyler yashirish bilan) — `js/social.js`
- Reklama joyi (bosh sahifa va katalog) — `js/config.js` → `ads`; reklama beruvchilar uchun sahifa: `#/reklama`
- Statistika: kunlik tashriflar, video ko'rishlari, "Eng ko'p ko'rilganlar" — `js/stats.js`, sahifa: `#/statistika`
- Maqolalar va yangiliklar — `js/articles.js`, sahifa: `#/maqolalar`
- Telegram kanalga avtomatik post (yangi video / qism / maqola) — `.github/workflows/telegram.yml`
- Katalog: janr, yil, fasl, holat, format, yosh chegarasi, til bo'yicha filtrlar va saralash
- Tepada "Janrlar" menyusi (janrlar, yillar, fasllar), tasodifiy anime tugmasi
- "Mening ro'yxatim": Ko'ryapman / Rejada / Ko'rib bo'ldim / Tashlab ketdim / Sevimlilar
- Ko'p qismli anime/seriallar (qismlar ro'yxati)
- Pleer: **tezlik 0.5x – 2x**, **sifat 144p – 1080p** (+ Avto)
- To'xtagan joydan davom ettirish, "Davom ettirish" qatori
- Donat (qo'llab-quvvatlash) tugmasi — `js/config.js` da sozlanadi
- Telefon va kompyuterga moslashgan

## Kompyuterda ochish
```powershell
powershell -ExecutionPolicy Bypass -File serve.ps1
```
So'ng brauzerda: http://localhost:8080

## Video qo'shish
`js/data.js` faylidagi namunani nusxalab, ro'yxatga qo'shing.

O'z videongizni 6 xil sifatga aylantirish (ffmpeg kerak):
```powershell
.\encode.ps1 -Video "video.mp4" -Name "video-nomi"
```
Keyin `data.js` da: `hls: "videos/video-nomi/master.m3u8"`

## Bepul domen: animefanuz.github.io
1. https://github.com da ro'yxatdan o'ting. **Username** ga `animefanuz` deb yozing.
2. Yangi repozitoriy yarating. Nomi aynan: `animefanuz.github.io`
3. "Add file → Upload files" orqali shu papkadagi hamma fayllarni yuklang.
4. Settings → Pages → Branch: `main`, papka `/ (root)` → Save.
5. 1–2 daqiqadan keyin sayt ochiladi: **https://animefanuz.github.io**

Zaxira variant (bepul): Netlify → `animefanuz.netlify.app`

Keyinchalik pullik domen olish mumkin: `animefan.uz` yoki `animefan.com`
va uni GitHub Pages'ga ulash mumkin (Settings → Pages → Custom domain).

## Reklama
`js/config.js` → `ads`:
- `phone` — "Bu yerga siz reklamangizni qo'yishingiz mumkin" bannerida chiqadigan telefon raqami.
- `banners` — reklama beruvchi topilganda uning rasmi (`img/ads/` papkasiga, taxminan 1200×200) va havolasi.
  Rasm qo'yilgan joyda telefonli banner o'rniga shu reklama chiqadi.

Reklama bosh sahifada va katalogda chiqadi. Video sahifasiga reklama qo'yilmaydi.

## Izohlar, reyting va statistika
Hozir izoh va baholar har bir tomoshabinning o'z brauzerida saqlanadi, statistika esa sanalmaydi.
Hamma bir-birining izohini ko'rishi va statistika ishlashi uchun bepul **Firebase** ulang (bir marta, ~10 daqiqa):

1. https://console.firebase.google.com ga Google akkauntingiz bilan kiring → **Create a project** → nomi `animefan` →
   **Google Analytics'ni yoqing** (batafsil statistika uchun: qaysi shahardan, telefondanmi yoki kompyuterdanmi) → **Create**.
2. Chap menyu: **Build → Authentication → Get started → Sign-in method → Anonymous → Enable → Save**.
3. Chap menyu: **Build → Firestore Database → Create database** → joylashuv: `eur3 (europe)` → **production mode** → **Create**.
4. Firestore'dagi **Rules** bo'limiga shu papkadagi `firestore.rules` faylining ichidagi matnni to'liq qo'ying → **Publish**.
5. Tishli g'ildirak ⚙ → **Project settings** → pastda **Your apps** → `</>` (Web) belgisi → nom `animefan` → **Register app**.
   Chiqqan `firebaseConfig` ichidagi `apiKey`, `authDomain`, `projectId`, `appId`, `measurementId` qiymatlarini `js/config.js` → `firebase` ga yozing
   (yoki Claude'ga yuboring — bu kalitlar maxfiy emas, ular saytda hammaga ko'rinadi).

Yomon izohni o'chirish: Firebase → Firestore Database → `comments` → kerakli izoh → **Delete document**.

Statistikani ko'rish: saytda `#/statistika` sahifasi (pastki menyuda "Statistika"),
batafsilroq — https://analytics.google.com (Google Analytics yoqilgan bo'lsa).
Kompyuteringizda (localhost) ochganingiz sanalmaydi.

## Har bir animening o'z sahifasi (Telegram va Google uchun)
Har bir video uchun alohida manzil bor: `https://animefanuz.github.io/anime/<id>/` (multfilm/kino — `/multfilm/<id>/`, `/kino/<id>/`).
Telegram'da ulashilganda rasmi, nomi va tavsifi chiqadi; Google har bir animeni alohida topadi.
Bu sahifalar, `sitemap.xml` va `robots.txt` GitHub Actions'da **o'zi** yasaladi (`.github/workflows/pages.yml`) —
`js/data.js` yoki `index.html` o'zgarganda. Qo'lda tegish shart emas.

Google'ga saytni tezroq tanitish: https://search.google.com/search-console → saytni qo'shing →
Sitemaps bo'limiga `sitemap.xml` deb yozing.

## Ilova (telefonga o'rnatish, bepul)
Sayt PWA ilova sifatida ishlaydi: Google Play yoki App Store kerak emas.
- **Android (Chrome):** saytdagi **«O'rnatish»** tugmasi yoki ⋮ menyu → **«Ilovani o'rnatish»**.
- **iPhone (Safari):** «Ulashish» ⬆️ → **«Bosh ekranga»** (На экран «Домой»).
- **Kompyuter (Chrome/Edge):** manzil satridagi o'rnatish belgisi.

Batafsil yo'riqnoma saytning o'zida: `#/ilova` sahifasi (pastki menyuda "📲 Ilova").
Fayllar: `manifest.webmanifest` (nomi, rangi, ikonkalari), `sw.js` (internet uzilganda ham ochilishi uchun), `img/app/` (ikonkalar).
Ilova saytning o'zi, shuning uchun saytga kiritilgan har qanday o'zgarish ilovada ham avtomatik ko'rinadi.

## Ro'yxatdan o'tish
Saytning tepasida **Kirish** tugmasi bor. Tomoshabin Google yoki email + parol bilan ro'yxatdan o'tsa,
sevimlilari, ro'yxatlari va ko'rish tarixi akkauntida saqlanadi va boshqa qurilmada ham ko'rinadi (`js/account.js`).
Ishlashi uchun Firebase konsolida bir marta yoqiladi:

1. **Build → Authentication → Sign-in method → Add new provider → Google → Enable** → support email tanlang → **Save**.
2. Xuddi shu yerda **Email/Password → Enable → Save**.
3. **Authentication → Settings → Authorized domains → Add domain** → `animefanuz.github.io` → **Add**.
4. **Firestore Database → Rules** ga `firestore.rules` faylini qayta to'liq qo'ying → **Publish** (unda `users` bo'limi qo'shilgan).

Foydalanuvchilar ro'yxati: Firebase → Authentication → **Users**. Parollar hech kimga (sizga ham) ko'rinmaydi.

## Telegram kanal
Saytga yangi video, yangi qism yoki maqola qo'shilganda (`js/data.js` / `js/articles.js` o'zgarganda)
bot uni rasm, tavsif va "▶️ Ko'rish" tugmasi bilan kanalga o'zi joylaydi (`.github/workflows/telegram.yml`).
Bir yuklashda ko'pi bilan 10 ta post, qolganlari bitta umumiy xabar bilan e'lon qilinadi.

Sozlash (bir marta):
1. Telegram'da **ommaviy kanal** oching (masalan `@animefanuz`).
2. **@BotFather** → `/newbot` → bot nomi va username (oxiri `bot` bilan tugaydi) → BotFather **token** beradi.
   Tokenni hech kimga yubormang.
3. Kanal → Administratorlar → botni qo'shing, **"Post messages"** huquqi bilan.
4. GitHub → repozitoriy → **Settings → Secrets and variables → Actions → New repository secret**:
   Name: `TELEGRAM_BOT_TOKEN`, Secret: BotFather bergan token.
5. `js/config.js` → `telegram.channel` ga kanal manzilini yozing (masalan `"animefanuz"`).

Sinash: GitHub → **Actions → "Telegram kanalga post" → Run workflow** (id bo'sh qolsa — sinov xabari keladi,
video id yozilsa — o'sha video post qilinadi, masalan `shum-bola`).

## Maqolalar
Yangi maqola yoki yangilik qo'shish: `js/articles.js` dagi namunani nusxalang.
Har bir matn ikki tilda yoziladi: `["o'zbekcha", "русский"]`. Maqola ichida saytdagi videolarni id si bilan ko'rsatish mumkin.

## Muhim
Faqat huquqi sizda bo'lgan yoki rasmiy kanallardagi videolarni joylang.
