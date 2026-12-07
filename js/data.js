/*
  VIDEOLAR RO'YXATI
  ------------------
  Yangi video qo'shish uchun pastdagi ro'yxatga yangi blok qo'shing.
  Bloklar orasiga vergul ( , ) qo'yishni unutmang.

  Maydonlar:
    id        lotin harflari va chiziqcha, takrorlanmasin: "naruto"
    title     asosiy nom
    alt       ruscha nomi — ixtiyoriy
    orig      asl (inglizcha/yaponcha) nomi — faqat qidiruv uchun, saytda ko'rinmaydi
    type      "anime" | "multfilm" | "kino"
    format    "Serial" | "Film"
    year      chiqqan yili: 2020
    season    chiqqan fasli: "qish" | "bahor" | "yoz" | "kuz" — ixtiyoriy
    status    "ongoing" (davom etmoqda) | "finished" (tugagan) — ixtiyoriy
    total     umumiy qismlar soni — ixtiyoriy
    age       yosh chegarasi: "0+" | "6+" | "12+" | "16+" | "18+"
    lang      tili: "Rus tilida", "O'zbek tilida" ...
    studio    studiya — ixtiyoriy
    genres    janrlar: ["Jangari", "Komediya"]
    desc      qisqacha tavsif
    note      qo'shimcha eslatma (masalan "Bepul faqat 1-qism") — ixtiyoriy
    featured  true — bosh sahifadagi katta bannerda chiqadi
    added     saytga qo'shilgan sana: "2026-12-07"
    youtube   bitta video bo'lsa — YouTube havolasi
    episodes  bir nechta qism bo'lsa:
              [ { title: "1-qism", youtube: "https://youtu.be/..." }, ... ]
    versions  true — "episodes" qismlar emas, balki bitta filmning turli tildagi variantlari

  Ruscha tavsifni js/data-ru.js fayliga yozing (kalit — shu yerdagi "id").
  Ruscha nom "alt" maydonidan olinadi.

  DIQQAT: faqat RASMIY kanallardagi videolarni qo'ying.
  ANIME: faqat rus yoki o'zbek tilida ovozli (yaponcha ovoz + subtitr qo'yilmaydi).
  INGLIZCHA va YAPONCHA ovozli videolar umuman qo'yilmaydi (anime, multfilm, kino — hammasi).
  Bir nechta ovozli (multi-audio) videolar ham qo'yilmaydi: saytdagi pleyer ularda asl
  (inglizcha) ovozni yoqadi. Masalan, Pokémon TV kanali shu sababli olib tashlangan.

  SAYT ANIME SAYTI: videolarning kamida 80% i anime bo'lishi kerak.
  Multfilm va kinolar faqat 1–2 ta eng mashhuri qoldirilgan (2026-12-07 da qolganlari o'chirildi;
  kerak bo'lsa ular git tarixida bor). Yangi multfilm/kino qo'shsangiz, anime ulushi 80% dan tushmasin.
*/
const ytLink = (id) => "https://www.youtube.com/watch?v=" + id;
// Qisqa yozuv: eps([["1-qism", "VIDEO_ID"], ["2-qism", "VIDEO_ID"]])
const eps = (list) => list.map(([title, id]) => ({ title, youtube: ytLink(id) }));

window.MOVIES = [
  /* ===================== ANIME (saytning asosiy qismi) ===================== */
  {
    id: "jujutsu-kaisen",
    title: "Sehrli jang",
    alt: "Магическая битва",
    orig: "Jujutsu Kaisen",
    type: "anime", format: "Serial",
    year: 2020, season: "kuz", status: "finished", total: 24,
    age: "16+", lang: "Rus tilida", studio: "MAPPA",
    genres: ["Jangari", "Fantastika", "Maktab", "Mistika"],
    desc: "Oddiy maktab o'quvchisi Yuji Itadori do'stlarini qutqarish uchun la'natlangan buyumni yutib yuboradi va ichida kuchli iblis paydo bo'ladi. Endi u la'natlarga qarshi kurashuvchi sehrgarlar maktabiga kiradi.",
    note: "Rasmiy kanal hozircha faqat 1-qismni joylagan",
    featured: true, added: "2026-12-07",
    episodes: [{ title: "1-qism", youtube: ytLink("DEqkukrLRYQ") }]
  },
  {
    id: "dr-stone",
    title: "Doktor Stoun",
    alt: "Доктор Стоун",
    orig: "Dr. Stone",
    type: "anime", format: "Serial",
    year: 2019, season: "yoz", status: "finished", total: 24,
    age: "12+", lang: "Rus tilida", studio: "TMS Entertainment",
    genres: ["Sarguzasht", "Ilmiy-fantastika", "Komediya"],
    desc: "Bir kuni butun insoniyat toshga aylanadi. Ming yillardan keyin uyg'ongan daho o'quvchi Senku tsivilizatsiyani noldan, faqat ilm-fan yordamida qayta tiklashga kirishadi.",
    note: "Rasmiy kanal hozircha faqat 1-qismni joylagan",
    added: "2026-12-07",
    episodes: [{ title: "1-qism", youtube: ytLink("L3LzPFMho18") }]
  },
  {
    id: "slime",
    title: "Shilimshiq bo'lib qayta tug'ilganim haqida",
    alt: "О моём перерождении в слизь",
    orig: "That Time I Got Reincarnated as a Slime",
    type: "anime", format: "Serial",
    year: 2018, season: "kuz", status: "finished", total: 24,
    age: "12+", lang: "Rus tilida", studio: "8bit",
    genres: ["Fantastika", "Isekai", "Komediya", "Sarguzasht"],
    desc: "Oddiy ofis xodimi boshqa dunyoda shilimshiq maxluq bo'lib qayta tug'iladi. Lekin aynan u sehrli mavjudotlar uchun yangi davlat qurishni boshlaydi.",
    note: "Rasmiy kanal hozircha faqat 1-qismni joylagan",
    added: "2026-12-07",
    episodes: [{ title: "1-qism", youtube: ytLink("QpffWnleWLw") }]
  },
  {
    id: "konosuba",
    title: "Bu ajoyib dunyoga xudolar marhamati",
    alt: "Да благословят боги этот прекрасный мир",
    orig: "KonoSuba",
    type: "anime", format: "Serial",
    year: 2016, season: "qish", status: "finished", total: 10,
    age: "16+", lang: "Rus tilida", studio: "Studio Deen",
    genres: ["Komediya", "Isekai", "Fantastika"],
    desc: "Kulgili tarzda halok bo'lgan Kazuma sehrli dunyoga tushadi va o'zi bilan ma'buda Akvani olib ketadi. Ammo uning jamoasi dunyodagi eng omadsiz qahramonlardan iborat.",
    note: "Rasmiy kanal hozircha faqat 1-qismni joylagan",
    added: "2026-12-07",
    episodes: [{ title: "1-qism", youtube: ytLink("OxHtMUentQ0") }]
  },
  {
    id: "classroom-of-the-elite",
    title: "Iqtidorlilar sinfiga xush kelibsiz",
    alt: "Добро пожаловать в класс превосходства",
    orig: "Classroom of the Elite",
    type: "anime", format: "Serial",
    year: 2017, season: "yoz", status: "finished", total: 12,
    age: "16+", lang: "Rus tilida", studio: "Lerche",
    genres: ["Psixologik", "Maktab", "Drama"],
    desc: "Nufuzli maktabda o'quvchilar ochkolar uchun kurashadi, eng past sinf esa hammaning nazaridan chetda. Bosiq Ayanokoji esa o'z qobiliyatlarini ehtiyotkorlik bilan yashiradi.",
    note: "Rasmiy kanal hozircha faqat 1-qismni joylagan",
    added: "2026-12-07",
    episodes: [{ title: "1-qism", youtube: ytLink("SPJoUEBhZyM") }]
  },
  {
    id: "hamefura",
    title: "Otome-o'yindagi yovuz qiz bo'lib qayta tug'ildim",
    alt: "Моя реинкарнация в отомэ-игре в качестве главной злодейки",
    orig: "My Next Life as a Villainess",
    type: "anime", format: "Serial",
    year: 2020, season: "bahor", status: "finished", total: 12,
    age: "12+", lang: "Rus tilida", studio: "Silver Link",
    genres: ["Komediya", "Romantika", "Isekai"],
    desc: "Katarina o'zi o'ynagan o'yinning yovuz qahramoni bo'lib qayta tug'ilganini tushunib qoladi. Endi u o'yindagi barcha yomon yakunlardan qochish uchun qiziqarli rejalar tuzadi.",
    note: "Rasmiy kanal hozircha faqat 1-qismni joylagan",
    added: "2026-12-07",
    episodes: [{ title: "1-qism", youtube: ytLink("A37V3dNXGG4") }]
  },
  {
    id: "nagatoro",
    title: "Meni masxara qilma, Nagatoro",
    alt: "Не издевайся надо мной, Нагаторо",
    orig: "Don't Toy with Me, Miss Nagatoro",
    type: "anime", format: "Serial",
    year: 2021, season: "bahor", status: "finished", total: 12,
    age: "16+", lang: "Rus tilida", studio: "Telecom Animation Film",
    genres: ["Komediya", "Romantika", "Maktab"],
    desc: "Uyatchan rassom-o'quvchi Naoto kutubxonada sho'x kichik sinf qizi Nagatoro bilan tanishadi. Qiz uni har kuni masxara qilib, jahlini chiqaradi — ammo asta-sekin ular orasida iliq munosabat paydo bo'ladi.",
    note: "Rasmiy kanal hozircha faqat 1-qismni joylagan",
    added: "2026-12-09",
    episodes: eps([["1-qism", "S1844jEFWz0"]])
  },
  {
    id: "beyblade-burst",
    title: "Beybleyd Byorst",
    alt: "Бейблэйд Бёрст",
    orig: "Beyblade Burst",
    type: "anime", format: "Serial",
    year: 2016, season: "bahor", status: "finished", total: 51,
    age: "6+", lang: "Rus tilida", studio: "OLM",
    genres: ["Sport", "Jangari", "Sarguzasht", "Bolalar"],
    desc: "Valt Aoi beybleyd — jangovar pirildoqlar o'yinini juda yaxshi ko'radi. U o'zining Valtriyek pirildog'i bilan dunyodagi eng kuchli bleyder bo'lishni orzu qiladi va do'stlari bilan qiziqarli turnirlarda qatnashadi.",
    note: "Rasmiy kanalda 1-mavsum qismlari bitta uzun videoda",
    added: "2026-12-10",
    episodes: eps([["1-mavsum (to'plam)", "iXc5zP6Fz24"]])
  },
  {
    id: "bakugan-armored-alliance",
    title: "Bakuganlar: Mustahkam ittifoq",
    alt: "Бакуганы: Нерушимый альянс",
    orig: "Bakugan: Armored Alliance",
    type: "anime", format: "Serial",
    year: 2020, season: "bahor", status: "finished",
    age: "6+", lang: "Rus tilida", studio: "TMS Entertainment",
    genres: ["Jangari", "Sarguzasht", "Fantastika", "Bolalar"],
    desc: "Den va uning do'stlari Bakuganlar — tirik jangovar maxluqlar bilan birga yangi dushmanlarga qarshi kurashadi. Endi Bakuganlar maxsus zirh kiyib, yanada kuchli bo'lgan.",
    note: "Cartoon Network Rossiya kanalida 4 ta qism bor",
    added: "2026-12-10",
    episodes: eps([
      ["Kung-fu ustasi", "YEi3j5SPYK8"],
      ["Mashhurlik uchun jang", "Yh4DgIFvvwg"],
      ["Sirli qasoskor", "8NbaAa9OXVI"],
      ["Uinton Liyaga qarshi", "NwKB_rPBMFc"]
    ])
  },

  /* ===================== MULTFILM VA KINO (faqat eng mashhurlari) ===================== */
  {
    id: "masha-i-medved",
    title: "Masha va Ayiq",
    alt: "Маша и Медведь",
    type: "multfilm", format: "Serial",
    year: 2009, season: "qish", status: "ongoing",
    age: "0+", lang: "Rus tilida", studio: "Animaccord",
    genres: ["Komediya", "Bolalar", "Oilaviy"],
    desc: "Sho'x qizcha Masha o'rmondagi mehribon Ayiqning tinch hayotini har kuni yangi sarguzashtga aylantiradi.",
    featured: true, added: "2026-12-07",
    episodes: [
      { title: "1–6-qismlar", youtube: ytLink("uriXIjs5U18") },
      { title: "Barcha qismlar ketma-ket", youtube: ytLink("MpovOWBY50Q") }
    ]
  },
  {
    id: "shum-bola",
    title: "Shum bola",
    alt: "Озорник",
    type: "kino", format: "Film", versions: true,
    year: 1977,
    age: "6+", lang: "O'zbek tilida", studio: "O'zbekfilm",
    genres: ["Komediya", "Sarguzasht", "Oilaviy"],
    desc: "G'afur G'ulomning mashhur qissasi asosida: tinib-tinchimas sho'x bola va uning do'sti Omonboy uydan ketib, kulgili va ibratli sarguzashtlarga duch keladi. Rejissyor: Damir Salimov.",
    featured: true, added: "2026-12-09",
    episodes: eps([["O'zbek tilida", "afCFvAnCdmA"], ["Rus tilida", "60v-6hjl_Wc"]])
  }
];
