# AnimeFan — anime, multfilm va kinolar

Anime, multfilm va kinolarni onlayn ko'rish uchun sayt.

## Imkoniyatlar
- Bo'limlar: Bosh sahifa, Anime, Multfilmlar, Kinolar + qidiruv
- Sayt tili: o'zbekcha / ruscha (tepadagi UZ/RU tugmasi), matnlar `js/i18n.js`, ruscha tavsiflar `js/data-ru.js`
- Sozlamalar (⚙): til, tungi/kunduzgi mavzu, kartochka o'lchami, bolalar rejimi (16+/18+ yashirish), keyingi qismga avtomatik o'tish
- Ko'rish tarixi, ulashish (Telegram), oldingi/keyingi qism tugmalari, qidiruv tavsiyalari ("/" tugmasi)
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

## Muhim
Faqat huquqi sizda bo'lgan yoki rasmiy kanallardagi videolarni joylang.
