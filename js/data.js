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
    id: "pokemon-advanced",
    title: "Pokémon: Advanced",
    alt: "Покемон: Продвинутое поколение",
    type: "anime", format: "Serial",
    year: 2002, season: "kuz", status: "finished",
    age: "6+", lang: "Rus tilida", studio: "OLM",
    genres: ["Sarguzasht", "Komediya", "Fantastika", "Bolalar"],
    desc: "Esh Hoenn mintaqasiga yo'l oladi va yangi do'stlari — May, Maks va Brok bilan birga yangi pokemonlarni uchratadi, sport zallarida jang qiladi. Pokémon'ning 6–9-mavsumlari.",
    note: "Rasmiy kanal tanlangan qismlarni bepul ko'rsatadi",
    featured: true, added: "2026-12-07",
    episodes: [
      ["6", "1", "zwDm6zeCw9w"], ["6", "2", "zdO7loiXnJc"], ["6", "4", "vr9r0_a_yFw"], ["6", "5", "YoEv8luV1JI"],
      ["6", "12", "A11zz84OqWs"], ["6", "13", "lSXSbLi8KaI"], ["6", "22", "ULunh5gdl-8"], ["6", "30", "3ck-vtkfMU8"],
      ["6", "37", "3LSWaU0Dzzg"], ["6", "38", "zggdwm9Vaqc"], ["6", "39", "zNbfIedhwbs"],
      ["7", "1", "2pfoBYZuqNQ"], ["7", "10", "2VWgxqYZBsQ"], ["7", "11", "l8-iTLbvdPw"], ["7", "13", "76uXWax_zXI"],
      ["7", "18", "shvDwmo3BGc"], ["7", "23", "9UycZ16xXq4"], ["7", "27", "rQFcpOZtK44"], ["7", "35", "Ml6QKFp0DvA"],
      ["7", "48", "DMcsIpB14P4"],
      ["8", "1", "gP1uHA39ksc"], ["8", "4", "3VLIapc3EHY"], ["8", "12", "jmc_ECxRw0g"], ["8", "13", "WDXyUZwoNf0"],
      ["8", "21", "DZ9B04aWBsw"], ["8", "29", "aCVJPxVJmIo"], ["8", "34", "Uoy7eA9HYL4"], ["8", "36", "9zH0hV_eSmk"],
      ["8", "37", "rJ-08x9gpIc"], ["8", "38", "cJjHFetMqn8"], ["8", "40", "6kZ6MqbfAP4"], ["8", "43", "RR0v4WO0ZGg"],
      ["9", "1", "qXWhloLj2bM"], ["9", "7", "6mnFIdUFW8s"], ["9", "9", "PdI6KA1s60Y"], ["9", "12", "o1RGpdIuC4g"],
      ["9", "18", "sHJnAa9KpBI"], ["9", "19", "go3Iq-uDH2I"], ["9", "20", "GfKyRqTx3EQ"], ["9", "30", "aUOQlOTO_pM"],
      ["9", "34", "hhtshMGiLHM"], ["9", "41", "YMFSudkUOC4"]
    ].map(([s, e, id]) => ({ title: s + "-mavsum, " + e + "-qism", youtube: ytLink(id) }))
  },
  {
    id: "pokemon-diamond-pearl",
    title: "Pokémon: Diamond and Pearl",
    alt: "Покемон: Алмаз и Жемчуг",
    type: "anime", format: "Serial",
    year: 2006, season: "kuz", status: "finished",
    age: "6+", lang: "Rus tilida", studio: "OLM",
    genres: ["Sarguzasht", "Komediya", "Fantastika", "Bolalar"],
    desc: "Esh Sinnoh mintaqasida yosh koordinator Dovn bilan tanishadi. Ular Brok bilan birga yangi musobaqalarda qatnashib, Raketa jamoasining hiyla-nayranglariga qarshi kurashadi. Pokémon'ning 10–11-mavsumlari.",
    note: "Rasmiy kanal tanlangan qismlarni bepul ko'rsatadi",
    added: "2026-12-08",
    episodes: [
      ["10", "1", "iPxSEVCvLLE"], ["10", "5", "avm4LtW5oGM"], ["10", "10", "MPJJDakkELM"], ["10", "12", "qHY8xKypgnc"],
      ["10", "13", "W3HdbKEaPi8"], ["10", "27", "pOmYPJCcfRM"], ["10", "29", "pymxpFKNXOM"], ["10", "36", "g6Sw9ZqjFtU"],
      ["10", "37", "ykb-X-ZKoow"], ["10", "38", "uojbAJ_1pWc"], ["10", "40", "rwlFHdTPi6w"],
      ["11", "1", "oV5q1W-jrkg"], ["11", "2", "rxxfFhorkfM"], ["11", "3", "NZxRjlxoQVI"], ["11", "9", "WZN2SlCFZjg"],
      ["11", "10", "c6kqy_0wnEg"], ["11", "11", "a7ahgooKun8"], ["11", "12", "zeB_Q0n5EXE"], ["11", "13", "6d1JfNLO5WI"],
      ["11", "16", "G0fN3fRdNBs"], ["11", "20", "WSmk2pAZHtw"], ["11", "31", "6QyPTbqd5Xk"], ["11", "39", "mvDujyJ-XHc"],
      ["11", "40", "cxISewZxMN4"], ["11", "42", "AMlq2BfHGoI"], ["11", "43", "5255YJFufIs"], ["11", "44", "dVptaGMFzVc"]
    ].map(([s, e, id]) => ({ title: s + "-mavsum, " + e + "-qism", youtube: ytLink(id) }))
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

  {
    id: "fena-pirate-princess",
    title: "Fena: Pirate Princess",
    alt: "Фена: Принцесса пиратов",
    type: "anime", format: "Serial",
    year: 2021, season: "yoz", status: "finished", total: 12,
    age: "12+", lang: "Yaponcha, rus subtitrli", studio: "Production I.G",
    genres: ["Sarguzasht", "Fantastika", "Tarixiy"],
    desc: "XVIII asr. Kemasi halokatga uchragan qiz Fena orolda ulg'ayadi va o'tmishi haqidagi sirni ochish uchun qaroqchilar bilan dengizga chiqadi.",
    note: "Rasmiy kanalda bepul faqat 1-qism",
    added: "2026-12-08",
    episodes: [{ title: "1-qism", youtube: ytLink("b-8miQP75So") }]
  },
  {
    id: "toji-no-miko",
    title: "Katana Maidens: Toji no Miko",
    alt: "Жрицы-мечницы",
    type: "anime", format: "Serial",
    year: 2018, season: "qish", status: "finished", total: 24,
    age: "12+", lang: "Yaponcha, rus subtitrli", studio: "Studio Gokumi",
    genres: ["Jangari", "Fantastika", "Maktab"],
    desc: "Qadimdan qilich ko'targan qiz-kohinlar odamlar dunyosiga yovuz ruhlarni qo'ymaydi. Musobaqa kuni bir qiz kutilmaganda qilichini tashkilot rahbariga qarshi ko'taradi.",
    note: "Rasmiy kanalda bepul faqat 1-qism",
    added: "2026-12-08",
    episodes: [{ title: "1-qism", youtube: ytLink("AVo_nIcuTVw") }]
  },
  {
    id: "holmes-of-kyoto",
    title: "Holmes of Kyoto",
    alt: "Холмс из Киото",
    type: "anime", format: "Serial",
    year: 2018, season: "yoz", status: "finished", total: 12,
    age: "12+", lang: "Yaponcha, rus subtitrli", studio: "Seven Arcs",
    genres: ["Detektiv", "Kundalik hayot", "Mistika"],
    desc: "Kiotodagi antikvar do'konida ishlaydigan o'tkir ko'zli yigit Kiyotaka mijozlarning buyumlari ortidagi sirlarni Sherlok Xolms kabi yechadi.",
    note: "Rasmiy kanalda bepul faqat 1-qism",
    added: "2026-12-08",
    episodes: [{ title: "1-qism", youtube: ytLink("5k2lK_psW3Q") }]
  },
  {
    id: "how-to-keep-a-mummy",
    title: "How to Keep a Mummy",
    alt: "Руководство по воспитанию мумии",
    type: "anime", format: "Serial",
    year: 2018, season: "qish", status: "finished", total: 12,
    age: "6+", lang: "Yaponcha, rus subtitrli", studio: "8bit",
    genres: ["Komediya", "Kundalik hayot", "Fantastika"],
    desc: "Maktab o'quvchisi Sora otasidan sovg'a sifatida kaftdek keladigan jajji mumiyani oladi. Ular orasida beg'ubor va kulgili do'stlik boshlanadi.",
    note: "Rasmiy kanalda bepul faqat 1-qism",
    added: "2026-12-08",
    episodes: [{ title: "1-qism", youtube: ytLink("tS09AmLPyoE") }]
  },
  {
    id: "island",
    title: "Island",
    alt: "Остров",
    type: "anime", format: "Serial",
    year: 2018, season: "yoz", status: "finished", total: 12,
    age: "16+", lang: "Yaponcha, rus subtitrli", studio: "feel.",
    genres: ["Mistika", "Romantika", "Drama"],
    desc: "Materikdan uzilib qolgan Urashima oroliga xotirasini yo'qotgan, o'zini kelajakdan kelgan deb ataydigan yigit kelib qoladi.",
    note: "Rasmiy kanalda bepul faqat 1-qism",
    added: "2026-12-08",
    episodes: [{ title: "1-qism", youtube: ytLink("B9yfTUE_sQs") }]
  },
  {
    id: "muv-luv-alternative",
    title: "Muv-Luv Alternative",
    alt: "Мав-Лав Альтернатива",
    type: "anime", format: "Serial",
    year: 2021, season: "kuz", status: "finished", total: 12,
    age: "16+", lang: "Yaponcha, rus subtitrli", studio: "Yumeta Company, Graphinica",
    genres: ["Ilmiy-fantastika", "Mexa", "Jangari", "Drama"],
    desc: "Insoniyat o'zga sayyoralik BETA maxluqlariga qarshi omon qolish urushini olib bormoqda. Yosh uchuvchilar ulkan jangovar robotlarda frontga chiqadi.",
    note: "Rasmiy kanalda bepul faqat 1-qism",
    added: "2026-12-08",
    episodes: [{ title: "1-qism", youtube: ytLink("1E6sPOUEbYI") }]
  },
  {
    id: "junji-ito-collection",
    title: "Junji Ito Collection",
    alt: "Коллекция Дзюндзи Ито",
    type: "anime", format: "Serial",
    year: 2018, season: "qish", status: "finished", total: 12,
    age: "18+", lang: "Yaponcha, rus subtitrli", studio: "Studio Deen",
    genres: ["Dahshat", "Mistika", "Psixologik"],
    desc: "Mashhur dahshat mangalari muallifi Junji Itoning qisqa hikoyalari asosidagi qo'rqinchli voqealar to'plami. Yuragi zaiflar uchun emas!",
    note: "Rasmiy kanalda bepul faqat 1-qism",
    added: "2026-12-08",
    episodes: [{ title: "1-qism", youtube: ytLink("AZNJLYnq73Y") }]
  },
  {
    id: "gundam-iron-blooded-orphans",
    title: "Mobile Suit Gundam: Iron-Blooded Orphans",
    alt: "Мобильный воин Гандам: Железнокровные сироты",
    type: "anime", format: "Serial",
    year: 2015, season: "kuz", status: "finished", total: 50,
    age: "16+", lang: "Yaponcha, rus subtitrli", studio: "Sunrise",
    cc: "ru",
    genres: ["Mexa", "Jangari", "Ilmiy-fantastika", "Drama"],
    desc: "Marsdagi yetim bolalar yollanma askar sifatida ishlaydi. Bir kuni ular qadimiy jangovar robot — Gundam Barbatos yordamida o'z taqdirlarini o'zgartirishga qaror qiladi.",
    note: "Rasmiy kanalda bepul faqat 1-qism. Rus subtitrlari avtomatik yoqiladi",
    added: "2026-12-08",
    episodes: [{ title: "1-qism", youtube: ytLink("QurnL3bCllY") }]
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
      { title: "1-mavsum (to'liq)", youtube: ytLink("6U6_5G7FPew") },
      { title: "2-mavsum (to'liq)", youtube: ytLink("N1-_EAxsGvA") },
      { title: "4-mavsum (to'liq)", youtube: ytLink("Lu0pj1L6mL8") }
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
