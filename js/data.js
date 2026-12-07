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

  Ruscha tavsifni js/data-ru.js fayliga yozing (kalit — shu yerdagi "id").
  Ruscha nom "alt" maydonidan olinadi.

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

  /* ----- O'zbek multfilmlari ----- */
  {
    id: "pomidor-doppi",
    title: "Pomidor Do'ppi",
    type: "multfilm", format: "Serial",
    status: "ongoing",
    age: "0+", lang: "O'zbek tilida",
    genres: ["Komediya", "Bolalar"],
    desc: "Quvnoq pomidorcha Do'ppi va uning do'stlari haqidagi o'zbek multserali. Har bir qismda kulgili voqealar va foydali saboqlar.",
    featured: true, added: "2026-12-08",
    episodes: [
      { title: "1–44-qismlar (to'plam)", youtube: ytLink("fw5zaXKruGk") },
      { title: "Barcha qismlar (mega to'plam)", youtube: ytLink("rCwjrgBZl8w") },
      { title: "Buvisi (to'plam)", youtube: ytLink("p7dQG-HwyQE") },
      { title: "Futbol ishqibozi (to'plam)", youtube: ytLink("R2r95T6wHW8") },
      { title: "50-qism: Kaktus", youtube: ytLink("Ojp4v9bf3Lw") }
    ]
  },
  {
    id: "uzbek-multfilmlari",
    title: "O'zbek multfilmlari to'plami",
    type: "multfilm", format: "Serial",
    age: "0+", lang: "O'zbek tilida",
    genres: ["Ertak", "Bolalar"],
    desc: "Bolalikdan tanish o'zbek multfilmlari: oq toychoq, qaysar jo'ja va boshqa qahramonlar haqida ibratli hikoyalar.",
    added: "2026-12-08",
    episodes: [
      { title: "Oq toychoq", youtube: ytLink("1mYTu6VLRvU") },
      { title: "Qaysar jo'ja", youtube: ytLink("V1dcj0gDv6I") },
      { title: "Bo'ynoq", youtube: ytLink("9OYuO_qJkQ8") }
    ]
  },
  {
    id: "onajon-ertaklari",
    title: "Onajon ertaklari",
    type: "multfilm", format: "Serial",
    year: 2026, status: "ongoing",
    age: "0+", lang: "O'zbek tilida",
    genres: ["Ertak", "Bolalar"],
    desc: "O'zbek xalq ertaklari va mashhur jahon ertaklari asosidagi yangi o'zbekcha multfilmlar.",
    added: "2026-12-08",
    episodes: [
      { title: "Zumrad va Qimmat", youtube: ytLink("GAHSwt0_5J8") },
      { title: "Echki va yetti uloqcha", youtube: ytLink("ztpXSw143os") },
      { title: "Irkit o'rdakcha", youtube: ytLink("ZUgVty3lvCU") },
      { title: "Qizil qalpoqcha", youtube: ytLink("T2EVVVCa1SE") }
    ]
  },

  /* ----- Rus multfilmlari ----- */
  {
    id: "tri-bogatyrya",
    title: "Uch bahodir",
    alt: "Три богатыря",
    type: "multfilm", format: "Film",
    year: 2010,
    age: "6+", lang: "Rus tilida", studio: "Melnitsa",
    genres: ["Komediya", "Sarguzasht", "Oilaviy"],
    desc: "Rus ertaklaridagi uch bahodir — Ilya Muromets, Dobrinya Nikitich, Alyosha Popovich — va ayyor so'zlovchi ot Yuliyning sarguzashtlari. «Melnitsa» studiyasining to'liq metrajli multfilmlari.",
    featured: true, added: "2026-12-08",
    episodes: [
      { title: "Shamaxa malikasi (2010)", youtube: ytLink("jEQvhO3QCDg") },
      { title: "Uzoq qirg'oqlarda (2012)", youtube: ytLink("Lub8x-mMjyQ") },
      { title: "Ot bilan yurish (2014)", youtube: ytLink("yYKW1DOsDE0") },
      { title: "Misr malikasi (2017)", youtube: ytLink("yfNbyy55vXg") }
    ]
  },
  {
    id: "barboskiny",
    title: "Barboskinlar",
    alt: "Барбоскины",
    type: "multfilm", format: "Serial",
    year: 2011, status: "ongoing",
    age: "0+", lang: "Rus tilida", studio: "Melnitsa",
    genres: ["Komediya", "Oilaviy", "Bolalar"],
    desc: "Besh nafar kuchukcha — aka-uka va opa-singillar — oilasidagi kundalik kulgili voqealar.",
    added: "2026-12-08",
    episodes: [
      { title: "Xuddi kinodagidek (to'plam)", youtube: ytLink("yuyRX2sw3Ew") }
    ]
  },
  {
    id: "fiksiki",
    title: "Fiksiklar",
    alt: "Фиксики",
    type: "multfilm", format: "Serial",
    year: 2010, status: "ongoing",
    age: "0+", lang: "Rus tilida", studio: "Aeroplan",
    genres: ["Ta'limiy", "Bolalar", "Komediya"],
    desc: "Texnika ichida yashaydigan jajji ustalar — fiksiklar — bola Dim Dimich bilan birga asboblar qanday ishlashini qiziqarli tarzda tushuntiradi.",
    added: "2026-12-08",
    episodes: [
      { title: "Oshxonada (to'plam)", youtube: ytLink("vfXd-FOVE_Q") },
      { title: "Sarguzasht qismlari (to'plam)", youtube: ytLink("vVQXkBDbG1E") },
      { title: "4-mavsum (to'liq)", youtube: ytLink("MeA5ak-EYew") },
      { title: "5-mavsum (to'liq)", youtube: ytLink("haW0yg4Fnq8") }
    ]
  },
  {
    id: "nu-pogodi-kanikuly",
    title: "Nu, pogodi! Ta'til",
    alt: "Ну, погоди! Каникулы",
    type: "multfilm", format: "Serial",
    year: 2021,
    age: "0+", lang: "Rus tilida", studio: "Soyuzmultfilm",
    genres: ["Komediya", "Bolalar"],
    desc: "Bo'ri va Quyonning yangi quvlashmachoqlari — mashhur sovet multfilmining yozgi ta'tilda kechadigan davomi.",
    added: "2026-12-08",
    episodes: [
      { title: "27–52-qismlar", youtube: ytLink("SxRLPgzxuHg") },
      { title: "Yangi yil to'plami", youtube: ytLink("lG70cKe4Syg") }
    ]
  },
  {
    id: "cheburashka",
    title: "Cheburashka",
    alt: "Чебурашка",
    type: "multfilm", format: "Serial",
    age: "0+", lang: "Rus tilida", studio: "Soyuzmultfilm",
    genres: ["Bolalar", "Oilaviy", "Komediya"],
    desc: "Hammaning sevimli qahramoni Cheburashka va uning do'stlari haqidagi «Soyuzmultfilm»ning yangi seriali.",
    added: "2026-12-08",
    episodes: [{ title: "1–10-qismlar", youtube: ytLink("BgKYc4_REE8") }]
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
  },

  /* ----- O'zbek filmlari (Uzbekkino / RizaNova rasmiy kanali) ----- */
  {
    id: "ilhaq",
    title: "Ilhaq",
    type: "kino", format: "Film",
    age: "12+", lang: "O'zbek tilida",
    genres: ["Drama", "Tarixiy"],
    desc: "Real voqealar asosida. Ikkinchi jahon urushi yillari: erini yo'qotgan Zulfiya Zokirova besh o'g'lini yolg'iz tarbiyalaydi. Urush boshlanib, o'g'illarining hammasi frontga ketadi va ona ularni kutib yashaydi.",
    featured: true, added: "2026-12-08",
    youtube: ytLink("ep2EoMZJVY4")
  },
  {
    id: "ayol-qismati",
    title: "Ayol qismati",
    type: "kino", format: "Film",
    year: 2022,
    age: "16+", lang: "O'zbek tilida",
    genres: ["Drama"],
    desc: "Bosim va yot g'oyalar ta'sirida hayoti izdan chiqqan ayol yaxshi hayot izlab yurtini tark etadi, ammo bu yo'l uni ekstremistlar nazoratidagi hududga olib boradi.",
    added: "2026-12-08",
    youtube: ytLink("XF3eJpPJt9M")
  },
  {
    id: "jasur",
    title: "Jasur",
    type: "kino", format: "Film",
    age: "16+", lang: "O'zbek tilida",
    genres: ["Jangari", "Drama"],
    desc: "Real voqealarga asoslangan film terrorizmga qarshi kurashda yurt tinchligi uchun jonini fido qilgan vatan himoyachilariga bag'ishlangan. Rejissyorlar: Bahodir Odilov, Najmiddin G'ulomov.",
    added: "2026-12-08",
    youtube: ytLink("8EdasvDM6g4")
  },
  {
    id: "pandemiya",
    title: "Pandemiya",
    type: "kino", format: "Film",
    age: "12+", lang: "O'zbek tilida",
    genres: ["Drama"],
    desc: "Voqealar O'zbekistonda koronavirus aniqlangan birinchi fuqaroning Fransiyadan qaytishi bilan boshlanadi: karantin, favqulodda holat va tinim bilmay ishlagan shifokorlar. Rejissyor: Abu Tolib Adamqulov.",
    added: "2026-12-08",
    youtube: ytLink("wULCnqpURlo")
  },
  {
    id: "uyga-qaytish",
    title: "Uyga qaytish",
    type: "kino", format: "Film",
    age: "12+", lang: "O'zbek tilida",
    genres: ["Drama", "Sarguzasht"],
    desc: "Tasodifan katta pulga ega bo'lib qolgan uch qiz sarguzashtlarga duch keladi va oxir-oqibat inson qadri pul bilan o'lchanmasligini anglaydi. Rejissyor: Dilshoda Qosimova.",
    added: "2026-12-08",
    youtube: ytLink("VlzB4a9XHS4")
  },
  {
    id: "panoh",
    title: "Panoh",
    type: "kino", format: "Film",
    age: "16+", lang: "O'zbek tilida",
    genres: ["Jangari", "Jinoyat"],
    desc: "Muvaffaqiyatli tadbirkorga tahdid keladi. U qizlarini himoya qilish uchun jang san'atini mukammal biladigan ikki yigitni tansoqchi qilib yollaydi.",
    added: "2026-12-08",
    youtube: ytLink("8dxJb9RVJas")
  },
  {
    id: "uch-qahramon",
    title: "Uch qahramon",
    type: "kino", format: "Film",
    age: "16+", lang: "O'zbek tilida",
    genres: ["Jangari", "Jinoyat"],
    desc: "Zafar Alimov yashirincha davlat to'ntarishiga tayyorlanadi: jinoyat buyurtmalari beriladigan Telegram-botni moliyalashtirib, yoshlarni o'z maqsadlari yo'lida aldaydi.",
    added: "2026-12-08",
    youtube: ytLink("RrOKftK5bjM")
  },
  {
    id: "sehrli-qalpoqcha",
    title: "Sehrli qalpoqcha",
    alt: "Волшебная шапочка",
    type: "kino", format: "Film",
    age: "6+", lang: "O'zbek tilida",
    genres: ["Bolalar", "Komediya", "Ertak"],
    desc: "Xudoyberdi To'xtaboyevning mashhur «Sariq devni minib» asari asosidagi bolalar filmi: sehrli qalpoqcha topib olgan sho'x bola Hoshimjonning sarguzashtlari. Rejissyorlar: Sarvar Karimov, Nozim Jumayev.",
    added: "2026-12-08",
    youtube: ytLink("nWQS38wkEzE")
  },

  /* ----- Rus kinolari (Mosfilm va Gorkiy kinostudiyasi rasmiy kanallari) ----- */
  {
    id: "brilliantovaya-ruka",
    title: "Brilliant qo'l",
    alt: "Бриллиантовая рука",
    type: "kino", format: "Film",
    year: 1968,
    age: "12+", lang: "Rus tilida", studio: "Mosfilm",
    genres: ["Komediya", "Jinoyat"],
    desc: "Oddiy xizmatchi Semyon Semyonovich chet el sayohatida tasodifan kontrabandachilar tuzog'iga tushadi: uning qo'liga oltin va brilliantlar yashirilgan gips qo'yiladi. Rejissyor: Leonid Gayday.",
    featured: true, added: "2026-12-08",
    youtube: ytLink("M9cGHdVbNXI")
  },
  {
    id: "kavkazskaya-plennica",
    title: "Kavkaz asirasi",
    alt: "Кавказская пленница, или Новые приключения Шурика",
    type: "kino", format: "Film",
    year: 1966,
    age: "6+", lang: "Rus tilida", studio: "Mosfilm",
    genres: ["Komediya", "Romantika"],
    desc: "Xalq og'zaki ijodini yig'ish uchun tog'li qishloqqa kelgan talaba Shurik aldov bilan go'zal Ninani o'g'irlashga sherik qilinadi va endi uni qutqarishga tushadi. Rejissyor: Leonid Gayday.",
    added: "2026-12-08",
    youtube: ytLink("0f1LxDfNpv0")
  },
  {
    id: "operaciya-y",
    title: "«Y» operatsiyasi",
    alt: "Операция «Ы» и другие приключения Шурика",
    type: "kino", format: "Film",
    year: 1965,
    age: "6+", lang: "Rus tilida", studio: "Mosfilm",
    genres: ["Komediya"],
    desc: "Talaba Shurik haqida uchta kulgili hikoya: qurilishdagi bezori bilan to'qnashuv, imtihon oldidan tushgan muhabbat va omborni talamoqchi bo'lgan uchta firibgar. Rejissyor: Leonid Gayday.",
    added: "2026-12-08",
    youtube: ytLink("7ICl3sPny94")
  },
  {
    id: "ivan-vasilevich",
    title: "Ivan Vasilyevich kasbini o'zgartiradi",
    alt: "Иван Васильевич меняет профессию",
    type: "kino", format: "Film",
    year: 1973,
    age: "6+", lang: "Rus tilida", studio: "Mosfilm",
    genres: ["Komediya", "Fantastika"],
    desc: "Ixtirochi Shurik vaqt mashinasini yasaydi: uy boshqaruvchisi Bunsha bilan o'g'ri Miloslavskiy podsho Ivan Grozniy saroyiga tushib qoladi, podshoning o'zi esa XX asr Moskvasida qoladi. Rejissyor: Leonid Gayday.",
    added: "2026-12-08",
    youtube: ytLink("TQ8onQu5QKY")
  },
  {
    id: "moskva-slezam-ne-verit",
    title: "Moskva ko'z yoshlarga ishonmaydi",
    alt: "Москва слезам не верит",
    type: "kino", format: "Film",
    year: 1979,
    age: "16+", lang: "Rus tilida", studio: "Mosfilm",
    genres: ["Drama", "Romantika"],
    desc: "Moskvaga kelgan uch dugonaning taqdiri. Yolg'iz ona bo'lib qolgan Katerina yillar o'tib zavod direktori bo'ladi va kutilmaganda haqiqiy baxtini topadi. «Oskar» mukofoti sohibi. Rejissyor: Vladimir Menshov.",
    added: "2026-12-08",
    episodes: [
      { title: "1-qism", youtube: ytLink("X7GuhjGZ-xs") },
      { title: "2-qism", youtube: ytLink("uUVd9j543s8") }
    ]
  },
  {
    id: "beloe-solnce-pustyni",
    title: "Sahroning oq quyoshi",
    alt: "Белое солнце пустыни",
    type: "kino", format: "Film",
    year: 1969,
    age: "12+", lang: "Rus tilida", studio: "Mosfilm",
    genres: ["Jangari", "Sarguzasht"],
    desc: "Fuqarolar urushidan keyin O'rta Osiyo sahrosi. Uyiga qaytayotgan askar Suxov bosmachi Abdullaning haramidagi ayollarni qo'riqlashga majbur bo'ladi. Rejissyor: Vladimir Motil.",
    added: "2026-12-08",
    youtube: ytLink("GqnqFhc9aho")
  },
  {
    id: "chelovek-s-bulvara-kapucinov",
    title: "Kaputsinlar bulvaridan kelgan odam",
    alt: "Человек с бульвара Капуцинов",
    type: "kino", format: "Film",
    year: 1987,
    age: "12+", lang: "Rus tilida", studio: "Mosfilm",
    genres: ["Komediya", "Sarguzasht"],
    desc: "Janob Ferst Yovvoyi G'arbdagi kovboylar shaharchasiga kino olib keladi va ekrandagi mo''jiza qo'pol odamlarni o'zgartira boshlaydi. Rejissyor: Alla Surikova.",
    added: "2026-12-08",
    youtube: ytLink("4JZzsIncaVo")
  },
  {
    id: "morozko",
    title: "Morozko",
    alt: "Морозко",
    type: "kino", format: "Film",
    year: 1964,
    age: "0+", lang: "Rus tilida", studio: "Gorkiy kinostudiyasi",
    genres: ["Ertak", "Oilaviy", "Bolalar"],
    desc: "Mehnatkash va mehribon Nastenka, maqtanchoq Ivan va sehrgar Morozko bobo haqidagi mashhur rus ertagi. Rejissyor: Aleksandr Rou.",
    added: "2026-12-08",
    youtube: ytLink("TESoWRfVPCc")
  },
  {
    id: "vechera-na-hutore",
    title: "Dikanka qishlog'idagi oqshomlar",
    alt: "Вечера на хуторе близ Диканьки",
    type: "kino", format: "Film",
    year: 1961,
    age: "6+", lang: "Rus tilida", studio: "Gorkiy kinostudiyasi",
    genres: ["Ertak", "Komediya", "Romantika"],
    desc: "Nikolay Gogol asari asosida. Temirchi Vakula sevgilisi Oksana uchun malikaning shippaklarini olib kelishga va'da beradi — buning uchun shaytonni minib Peterburgga uchadi. Rejissyor: Aleksandr Rou.",
    added: "2026-12-08",
    youtube: ytLink("YrsqKUD3Be8")
  }
];
