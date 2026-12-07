/*
  SAYT SOZLAMALARI
  -----------------
  Donat (qo'llab-quvvatlash) tugmasi shu yerda sozlanadi.

  links — to'lov sahifalaringiz havolalari (Payme, Click va h.k.).
          Faqat https:// bilan boshlanadigan havolalar ishlaydi.
  card  — ixtiyoriy: karta raqami (Humo / Uzcard). Bo'sh qoldirsangiz, ko'rinmaydi.

  Agar links ham, card ham bo'sh bo'lsa — internetdagi saytda donat tugmasi umuman ko'rinmaydi
  (faqat kompyuteringizda, localhost'da, sozlash eslatmasi bilan ko'rinadi).
*/
window.SITE_CONFIG = {
  donate: {
    title: "AnimeFan'ni qo'llab-quvvatlang",
    text: "Sayt hamma uchun bepul. Agar sizga yoqqan bo'lsa, istalgan miqdorda yordam berishingiz mumkin — bu saytni rivojlantirishga sarflanadi. Rahmat!",
    links: [
      // { name: "Payme", url: "https://..." },
      // { name: "Click", url: "https://..." }
    ],
    card: "9860 2301 0238 2945",        // <-- karta raqamingizni shu qo'shtirnoq ichiga yozing
    cardOwner: ""                       // <-- karta egasining ismi (bo'sh qolsa — saytda ko'rinmaydi)
  },

  /*
    REKLAMA
    phone   — reklama bo'yicha telefon raqami ("Bu yerga reklamangizni qo'yishingiz mumkin" bannerida chiqadi).
    banners — reklama beruvchi topilganda shu yerga uning rasmi va havolasini yozing.
              Rasm yo'q bo'lsa, o'rniga "Bu yerga siz reklamangizni qo'yishingiz mumkin" chiqadi.
              place: "home" (bosh sahifa), "catalog" (katalog) yoki "all" (ikkalasi ham)
              Rasm o'lchami: 1200×200 (yoki shunga o'xshash keng rasm), img/ads/ papkasiga qo'ying.
  */
  ads: {
    phone: "+998 93 877 09 28",
    banners: [
      // { image: "img/ads/reklama1.jpg", link: "https://...", place: "home", alt: "Do'kon nomi" }
    ]
  },

  /*
    TELEGRAM KANAL
    channel — kanal manzili (@ belgisisiz), masalan "animefanuz".
              Yozilsa: saytda "Telegram kanalimiz" havolasi chiqadi va yangi videolar kanalga avtomatik joylanadi
              (README.md → "Telegram kanal").
  */
  telegram: {
    channel: "animefan_uz1"
  },

  /*
    IZOHLAR, REYTING VA STATISTIKA
    Firebase'dan olingan sozlamani shu yerga yozing (README.md → "Izohlar, reyting va statistika").
    Bo'sh bo'lsa — izoh va baholar faqat har kimning o'z brauzerida saqlanadi, statistika sanalmaydi.
    measurementId ("G-...") — ixtiyoriy, Google Analytics uchun.
  */
  firebase: {
    apiKey: "AIzaSyDU3omQbZRSN4C8TJWuMxSTitR7BEP_SMw",
    authDomain: "animefan-93f77.firebaseapp.com",
    projectId: "animefan-93f77",
    appId: "1:696112316993:web:ee8f8fc70d98174634fcc0",
    measurementId: "G-BPD5DN5MZN"
  }
};
