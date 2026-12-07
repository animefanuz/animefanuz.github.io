/*
  VIDEOLAR RO'YXATI
  ------------------
  Yangi video qo'shish uchun pastdagi ro'yxatga yangi blok qo'shing.
  Bloklar orasiga vergul ( , ) qo'yishni unutmang.

  Maydonlar:
    id        lotin harflari va chiziqcha, takrorlanmasin: "naruto"
    title     asosiy nom
    alt       boshqa nomi (ruscha yoki asl nomi) — ixtiyoriy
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

  DIQQAT: faqat RASMIY kanallardagi videolarni qo'ying.
*/
const ytLink = (id) => "https://www.youtube.com/watch?v=" + id;

window.MOVIES = [
  /* ===================== ANIME ===================== */
  {
    id: "jujutsu-kaisen",
    title: "Jujutsu Kaisen",
    alt: "Магическая битва",
    type: "anime", format: "Serial",
    year: 2020, season: "kuz", status: "finished", total: 24,
    age: "16+", lang: "Rus tilida", studio: "MAPPA",
    genres: ["Jangari", "Fantastika", "Maktab", "Mistika"],
    desc: "Oddiy maktab o'quvchisi Yuji Itadori do'stlarini qutqarish uchun la'natlangan buyumni yutib yuboradi va ichida kuchli iblis paydo bo'ladi. Endi u la'natlarga qarshi kurashuvchi sehrgarlar maktabiga kiradi.",
    note: "Rasmiy kanalda bepul faqat 1-qism",
    featured: true, added: "2026-12-07",
    episodes: [{ title: "1-qism", youtube: ytLink("DEqkukrLRYQ") }]
  },
  {
    id: "pokemon",
    title: "Pokémon",
    alt: "Покемон",
    type: "anime", format: "Serial",
    year: 1997, season: "bahor", status: "ongoing",
    age: "6+", lang: "Rus tilida", studio: "OLM",
    genres: ["Sarguzasht", "Komediya", "Fantastika", "Bolalar"],
    desc: "Yosh murabbiylar pokemonlarni tutib, ular bilan do'stlashadi va eng kuchli murabbiy bo'lish uchun sayohatga chiqadi. Butun dunyo bolalari sevgan sarguzasht.",
    note: "Rasmiy kanal tanlangan qismlarni bepul ko'rsatadi",
    featured: true, added: "2026-12-07",
    episodes: [
      { title: "6-fasl, 1-qism", youtube: ytLink("zwDm6zeCw9w") },
      { title: "6-fasl, 2-qism", youtube: ytLink("zdO7loiXnJc") },
      { title: "7-fasl, 1-qism", youtube: ytLink("2pfoBYZuqNQ") },
      { title: "10-fasl, 1-qism", youtube: ytLink("iPxSEVCvLLE") },
      { title: "11-fasl, 1-qism", youtube: ytLink("oV5q1W-jrkg") },
      { title: "11-fasl, 44-qism", youtube: ytLink("dVptaGMFzVc") }
    ]
  },
  {
    id: "dr-stone",
    title: "Dr. Stone",
    alt: "Доктор Стоун",
    type: "anime", format: "Serial",
    year: 2019, season: "yoz", status: "finished", total: 24,
    age: "12+", lang: "Rus tilida", studio: "TMS Entertainment",
    genres: ["Sarguzasht", "Ilmiy-fantastika", "Komediya"],
    desc: "Bir kuni butun insoniyat toshga aylanadi. Ming yillardan keyin uyg'ongan daho o'quvchi Senku tsivilizatsiyani noldan, faqat ilm-fan yordamida qayta tiklashga kirishadi.",
    note: "Rasmiy kanalda bepul faqat 1-qism",
    added: "2026-12-07",
    episodes: [{ title: "1-qism", youtube: ytLink("L3LzPFMho18") }]
  },
  {
    id: "slime",
    title: "That Time I Got Reincarnated as a Slime",
    alt: "О моём перерождении в слизь",
    type: "anime", format: "Serial",
    year: 2018, season: "kuz", status: "finished", total: 24,
    age: "12+", lang: "Rus tilida", studio: "8bit",
    genres: ["Fantastika", "Isekai", "Komediya", "Sarguzasht"],
    desc: "Oddiy ofis xodimi boshqa dunyoda shilimshiq maxluq bo'lib qayta tug'iladi. Lekin aynan u sehrli mavjudotlar uchun yangi davlat qurishni boshlaydi.",
    note: "Rasmiy kanalda bepul faqat 1-qism",
    added: "2026-12-07",
    episodes: [{ title: "1-qism", youtube: ytLink("QpffWnleWLw") }]
  },
  {
    id: "konosuba",
    title: "KonoSuba",
    alt: "Да благословят боги этот прекрасный мир",
    type: "anime", format: "Serial",
    year: 2016, season: "qish", status: "finished", total: 10,
    age: "16+", lang: "Rus tilida", studio: "Studio Deen",
    genres: ["Komediya", "Isekai", "Fantastika"],
    desc: "Kulgili tarzda halok bo'lgan Kazuma sehrli dunyoga tushadi va o'zi bilan ma'buda Akvani olib ketadi. Ammo uning jamoasi dunyodagi eng omadsiz qahramonlardan iborat.",
    note: "Rasmiy kanalda bepul faqat 1-qism",
    added: "2026-12-07",
    episodes: [{ title: "1-qism", youtube: ytLink("OxHtMUentQ0") }]
  },
  {
    id: "re-zero",
    title: "Re:Zero",
    alt: "Re:Zero. Жизнь с нуля в другом мире",
    type: "anime", format: "Serial",
    year: 2016, season: "bahor", status: "finished", total: 25,
    age: "16+", studio: "White Fox",
    genres: ["Drama", "Fantastika", "Isekai", "Psixologik"],
    desc: "Boshqa dunyoga tushib qolgan Subaru har safar halok bo'lganda vaqt orqaga qaytishini bilib oladi. U do'stlarini qutqarish uchun bir xil kunni qayta-qayta yashashga majbur.",
    note: "Rasmiy kanalda bepul faqat 1-qism (rejissyor versiyasi)",
    added: "2026-12-07",
    episodes: [{ title: "1-qism", youtube: ytLink("LQdVJUqF9ho") }]
  },
  {
    id: "classroom-of-the-elite",
    title: "Classroom of the Elite",
    alt: "Добро пожаловать в класс превосходства",
    type: "anime", format: "Serial",
    year: 2017, season: "yoz", status: "finished", total: 12,
    age: "16+", lang: "Rus tilida", studio: "Lerche",
    genres: ["Psixologik", "Maktab", "Drama"],
    desc: "Nufuzli maktabda o'quvchilar ochkolar uchun kurashadi, eng past sinf esa hammaning nazaridan chetda. Bosiq Ayanokoji esa o'z qobiliyatlarini ehtiyotkorlik bilan yashiradi.",
    note: "Rasmiy kanalda bepul faqat 1-qism",
    added: "2026-12-07",
    episodes: [{ title: "1-qism", youtube: ytLink("SPJoUEBhZyM") }]
  },
  {
    id: "hamefura",
    title: "My Next Life as a Villainess",
    alt: "Моя реинкарнация в отомэ-игре в качестве главной злодейки",
    type: "anime", format: "Serial",
    year: 2020, season: "bahor", status: "finished", total: 12,
    age: "12+", lang: "Rus tilida", studio: "Silver Link",
    genres: ["Komediya", "Romantika", "Isekai"],
    desc: "Katarina o'zi o'ynagan o'yinning yovuz qahramoni bo'lib qayta tug'ilganini tushunib qoladi. Endi u o'yindagi barcha yomon yakunlardan qochish uchun qiziqarli rejalar tuzadi.",
    note: "Rasmiy kanalda bepul faqat 1-qism",
    added: "2026-12-07",
    episodes: [{ title: "1-qism", youtube: ytLink("A37V3dNXGG4") }]
  },

  /* ===================== MULTFILMLAR ===================== */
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
    id: "smeshariki",
    title: "Smeshariki",
    alt: "Смешарики",
    type: "multfilm", format: "Serial",
    year: 2004, status: "ongoing",
    age: "0+", lang: "Rus tilida", studio: "Riki",
    genres: ["Komediya", "Bolalar", "Ta'limiy"],
    desc: "Dumaloq va quvnoq qahramonlar — Krosh, Yojik, Nyusha va boshqalar do'stlik, mehr va dunyo haqida ko'p narsalarni o'rganadi.",
    added: "2026-12-07",
    episodes: [
      { title: "1-fasl (to'liq)", youtube: ytLink("6U6_5G7FPew") },
      { title: "2-fasl (to'liq)", youtube: ytLink("N1-_EAxsGvA") },
      { title: "4-fasl (to'liq)", youtube: ytLink("Lu0pj1L6mL8") }
    ]
  },
  {
    id: "novoe-prostokvashino",
    title: "Yangi Prostokvashino",
    alt: "Новое Простоквашино",
    type: "multfilm", format: "Serial",
    year: 2018, status: "ongoing",
    age: "0+", lang: "Rus tilida", studio: "Soyuzmultfilm",
    genres: ["Komediya", "Bolalar", "Oilaviy"],
    desc: "Mushuk Matroskin, it Sharik va Fyodor amaki qishloqdagi uyida yana kulgili voqealarga duch keladi. Mashhur sovet multfilmining yangi davomi.",
    added: "2026-12-07",
    episodes: [
      { title: "1–30-qismlar", youtube: ytLink("APy0ziPwGW4") },
      { title: "31–50-qismlar", youtube: ytLink("0CVQBuG9CZY") },
      { title: "51–70-qismlar", youtube: ytLink("hAR0bGGnvOw") }
    ]
  },

  /* ===================== KINOLAR ===================== */
  {
    id: "ironiya-sudby",
    title: "Taqdir kinoyasi",
    alt: "Ирония судьбы, или С лёгким паром!",
    type: "kino", format: "Film",
    year: 1976,
    age: "12+", lang: "Rus tilida", studio: "Mosfilm",
    genres: ["Komediya", "Romantika"],
    desc: "Yangi yil arafasida do'stlari bilan hammomga borgan Moskvalik shifokor adashib Leningradga uchib ketadi va xuddi o'z manzilidagi begona kvartirada uyg'onadi. Rejissyor: Eldar Ryazanov.",
    featured: true, added: "2026-12-07",
    episodes: [
      { title: "1-qism", youtube: ytLink("L5GnqepBJkE") },
      { title: "2-qism", youtube: ytLink("fhRz-UQvhkQ") }
    ]
  },
  {
    id: "sluzhebny-roman",
    title: "Ishxonadagi ishq",
    alt: "Служебный роман",
    type: "kino", format: "Film",
    year: 1977,
    age: "12+", lang: "Rus tilida", studio: "Mosfilm",
    genres: ["Komediya", "Romantika"],
    desc: "Kamtar xodim Novoseltsev lavozim olish uchun qattiqqo'l boshlig'iga ataylab yaqinlashmoqchi bo'ladi, ammo hammasi kutilmagan tomonga burilib ketadi. Rejissyor: Eldar Ryazanov.",
    added: "2026-12-07",
    episodes: [
      { title: "1-qism", youtube: ytLink("hR-1QGMK75c") },
      { title: "2-qism", youtube: ytLink("kUNy3NrxZAc") }
    ]
  },
  {
    id: "dzhentlmeny-udachi",
    title: "Omadli janoblar",
    alt: "Джентльмены удачи",
    type: "kino", format: "Film",
    year: 1971,
    age: "12+", lang: "Rus tilida", studio: "Mosfilm",
    genres: ["Komediya", "Jinoyat"],
    desc: "Bolalar bog'chasi mudiri xavfli jinoyatchiga o'xshab qolgani uchun uning o'rniga qamoqxonaga yuboriladi va o'g'irlangan dubulg'ani topishga harakat qiladi.",
    added: "2026-12-07",
    youtube: ytLink("8tJPKSz6Gaw")
  },
  {
    id: "devchata",
    title: "Qizlar",
    alt: "Девчата",
    type: "kino", format: "Film",
    year: 1961,
    age: "6+", lang: "Rus tilida", studio: "Mosfilm",
    genres: ["Komediya", "Romantika"],
    desc: "Shimoliy o'rmon posyolkasiga kelgan yosh oshpaz qiz Tosya o'zining samimiyligi bilan hammaning, hatto eng mag'rur yigitning ham qalbini zabt etadi.",
    added: "2026-12-07",
    youtube: ytLink("8CYY8EM5xYE")
  },
  {
    id: "armon",
    title: "Armon",
    type: "kino", format: "Film",
    year: 1986,
    age: "12+",
    genres: ["Drama", "Romantika"],
    desc: "Otasidan erta ayrilgan Bo'ri shaharda ulg'ayib, elektromontyor bo'lib tug'ilgan qishlog'iga qaytadi. Qishloq qizlari unga havas qiladi, lekin uning ko'ngli allaqachon bir qizda.",
    added: "2026-12-07",
    youtube: ytLink("QHQYHRwtPdc")
  }
];
