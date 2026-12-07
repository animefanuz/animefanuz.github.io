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
    versions  true — "episodes" qismlar emas, balki bitta filmning turli tildagi variantlari

  Ruscha tavsifni js/data-ru.js fayliga yozing (kalit — shu yerdagi "id").
  Ruscha nom "alt" maydonidan olinadi.

  DIQQAT: faqat RASMIY kanallardagi videolarni qo'ying.
*/
const ytLink = (id) => "https://www.youtube.com/watch?v=" + id;
// Qisqa yozuv: eps([["1-qism", "VIDEO_ID"], ["2-qism", "VIDEO_ID"]])
const eps = (list) => list.map(([title, id]) => ({ title, youtube: ytLink(id) }));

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
      { title: "Bo'ynoq", youtube: ytLink("9OYuO_qJkQ8") },
      { title: "Do'stlar", youtube: ytLink("_4Qfjp8G1Zs") },
      { title: "Birlashgan o'zar", youtube: ytLink("Gict-r4kapk") },
      { title: "Ochko'z xo'roz", youtube: ytLink("Q_1zK4WbgcA") },
      { title: "Alpomish", youtube: ytLink("OC_nGD_ftXc") }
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
    year: 2004,
    age: "6+", lang: "Rus tilida", studio: "Melnitsa",
    genres: ["Komediya", "Sarguzasht", "Oilaviy"],
    desc: "Rus ertaklaridagi uch bahodir — Ilya Muromets, Dobrinya Nikitich, Alyosha Popovich — va ayyor so'zlovchi ot Yuliyning sarguzashtlari. «Melnitsa» studiyasining to'liq metrajli multfilmlari.",
    featured: true, added: "2026-12-08",
    episodes: [
      { title: "Alyosha Popovich va Tugarin Ilon (2004)", youtube: ytLink("8vPQKM5UOJU") },
      { title: "Ilya Muromets va Bulbul-Qaroqchi (2007)", youtube: ytLink("mMmTAh4_xDc") },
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
      { title: "5-mavsum (to'liq)", youtube: ytLink("haW0yg4Fnq8") },
      { title: "«Katta sir» filmi (2017)", youtube: ytLink("DeOqomGxJYY") },
      { title: "«Kratobotlarga qarshi» filmi (2019)", youtube: ytLink("Icg1qYs40Po") }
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
  },

  /* =====================================================================
     YANGI QO'SHILGANLAR (2026-12-09)
     ===================================================================== */

  /* ----- Anime ----- */
  {
    id: "gundam-unicorn",
    title: "Mobile Suit Gundam Unicorn RE:0096",
    alt: "Мобильный воин Гандам Единорог",
    type: "anime", format: "Serial",
    year: 2016, season: "bahor", status: "finished", total: 22,
    age: "12+", lang: "Yaponcha, rus subtitrli", studio: "Sunrise",
    cc: "ru",
    genres: ["Mexa", "Ilmiy-fantastika", "Jangari", "Drama"],
    desc: "Koinot asri 0096. Kosmik koloniyada yashovchi o'smir Banagher Links sirli qiz Audrey bilan tanishadi va «Laplas qutisi» sirining kaliti bo'lgan Unicorn Gundam robotining uchuvchisiga aylanadi.",
    note: "Rus subtitrlari avtomatik yoqiladi",
    featured: true, added: "2026-12-09",
    episodes: eps([
      "9isbRbLD2GE", "oLt-HsDa4yc", "cRJMt9h-S9A", "7g0x6YeRFzs", "4QGubWs8zRA", "mxgm2VxpGds", "KY75kmnHp1I", "SG7xRduIzGE",
      "dEHKf9RLyYw", "V1mSPIKwnpw", "OlK4Cl6Og6Y", "X2jNYdHCkEI", "bjm8Fx1fkZ8", "RveC7fPRX18", "15dfvJO6koY", "k99rDwvXmXM",
      "PM1h-keZk4E", "4iuw5pRPUWw", "D1uteeMC9As", "pNYHgrbCHag", "tgXFTJZxoLA", "tn967iE1pn8"
    ].map((id, i) => [i + 1 + "-qism", id]))
  },
  {
    id: "nagatoro",
    title: "Don't Toy with Me, Miss Nagatoro",
    alt: "Не издевайся надо мной, Нагаторо",
    type: "anime", format: "Serial",
    year: 2021, season: "bahor", status: "finished", total: 12,
    age: "16+", lang: "Rus tilida", studio: "Telecom Animation Film",
    genres: ["Komediya", "Romantika", "Maktab"],
    desc: "Uyatchan rassom-o'quvchi Naoto kutubxonada sho'x kichik sinf qizi Nagatoro bilan tanishadi. Qiz uni har kuni masxara qilib, jahlini chiqaradi — ammo asta-sekin ular orasida iliq munosabat paydo bo'ladi.",
    note: "Rasmiy kanalda bepul faqat 1-qism",
    added: "2026-12-09",
    episodes: eps([["1-qism", "S1844jEFWz0"]])
  },
  {
    id: "ancient-magus-bride",
    title: "The Ancient Magus' Bride",
    alt: "Невеста чародея",
    type: "anime", format: "Serial",
    year: 2017, season: "kuz", status: "finished", total: 24,
    age: "16+", lang: "Yaponcha, rus subtitrli", studio: "Wit Studio",
    genres: ["Fantastika", "Drama", "Romantika", "Mistika"],
    desc: "Hayotdan umidini uzgan yolg'iz qiz Chise kim oshdi savdosida sotiladi. Uni boshi hayvonnikiga o'xshash sirli sehrgar Elias sotib oladi va shogirdi hamda bo'lajak kelini qiladi.",
    note: "Rasmiy kanalda bepul faqat 1-qism",
    added: "2026-12-09",
    episodes: eps([["1-qism", "ZVV-dR_RpYw"]])
  },
  {
    id: "salaryman-club",
    title: "Salaryman's Club",
    alt: "Клуб белых воротничков",
    type: "anime", format: "Serial",
    year: 2022, season: "bahor", status: "finished", total: 12,
    age: "12+", lang: "Yaponcha, rus subtitrli", studio: "Liden Films",
    genres: ["Sport", "Drama", "Komediya"],
    desc: "Omadsizlikdan keyin badmintonchi Mikoto oddiy ofis xodimi bo'lib ishga kiradi. Yangi kompaniyada u korporativ badminton jamoasiga qo'shiladi va o'yinga bo'lgan muhabbatini qayta topadi.",
    note: "Rasmiy kanalda bepul faqat 1-qism",
    added: "2026-12-09",
    episodes: eps([["1-qism", "HQTTo-_JTtI"]])
  },
  {
    id: "girlfriend-girlfriend",
    title: "Girlfriend, Girlfriend",
    alt: "Мои девушки",
    type: "anime", format: "Serial",
    year: 2021, season: "yoz", status: "finished", total: 12,
    age: "16+", lang: "Yaponcha, rus subtitrli", studio: "Tezuka Productions",
    genres: ["Komediya", "Romantika", "Maktab"],
    desc: "Naoya nihoyat bolalikdagi dugonasi Saki bilan uchrasha boshlaydi. Ammo ertasiga unga boshqa qiz sevgi izhor qiladi — va Naoya ikkalasi bilan birga bo'lishni taklif qilib, kulgili vaziyatga tushadi.",
    note: "Rasmiy kanalda bepul faqat 1-qism",
    added: "2026-12-09",
    episodes: eps([["1-qism", "4lL3cwLBnE4"]])
  },
  {
    id: "aquatope",
    title: "The Aquatope on White Sand",
    alt: "Акватоп на белом песке",
    type: "anime", format: "Serial",
    year: 2021, season: "yoz", status: "finished", total: 24,
    age: "12+", lang: "Yaponcha, rus subtitrli", studio: "P.A. Works",
    genres: ["Drama", "Kundalik hayot"],
    desc: "Ishsiz qolgan sobiq aydol Fuuka Okinavaga keladi va yopilish arafasidagi kichik akvariumda ishlovchi qiz Kukuru bilan tanishadi. Ikkovi birgalikda akvariumni saqlab qolishga harakat qiladi.",
    note: "Rasmiy kanalda bepul faqat 1-qism",
    added: "2026-12-09",
    episodes: eps([["1-qism", "8EZoi3AqVqg"]])
  },

  /* ----- Rus multfilmlari ----- */
  {
    id: "tri-kota",
    title: "Uch mushukcha",
    alt: "Три кота",
    type: "multfilm", format: "Serial",
    year: 2015, status: "ongoing",
    age: "0+", lang: "Rus tilida", studio: "Metronome Films",
    genres: ["Komediya", "Bolalar", "Oilaviy"],
    desc: "Uch mushukcha — Korjik, Kompot va Karamelka — ota-onasi bilan birga har kuni yangi narsalarni o'rganadi va kichik sarguzashtlarni boshdan kechiradi.",
    featured: true, added: "2026-12-09",
    episodes: eps([
      ["Eng yaxshi qismlar (to'plam)", "n0G6-cBEpSQ"], ["Quvnoq qismlar (to'plam)", "HRL1dgkLg1M"],
      ["Kulgili qismlar (to'plam)", "YcFOn0mojqw"], ["Qishki qismlar (to'plam)", "oET4EKBJVaE"]
    ])
  },
  {
    id: "masha-skazki",
    title: "Mashaning ertaklari",
    alt: "Машины сказки",
    type: "multfilm", format: "Serial",
    year: 2012, status: "ongoing",
    age: "0+", lang: "Rus tilida", studio: "Animaccord",
    genres: ["Ertak", "Bolalar", "Komediya"],
    desc: "Masha mashhur ertaklarni o'zicha — juda kulgili qilib — so'zlab beradi. «Masha va Ayiq» multfilmining davomi.",
    added: "2026-12-09",
    episodes: eps([["1–5-qismlar", "2b-FsX1Khyo"], ["Katta to'plam", "C3Po4kkrpvE"]])
  },
  {
    id: "masha-strashilki",
    title: "Mashaning qo'rqinchli hikoyalari",
    alt: "Машкины страшилки",
    type: "multfilm", format: "Serial",
    year: 2014, status: "finished", total: 26,
    age: "6+", lang: "Rus tilida", studio: "Animaccord",
    genres: ["Komediya", "Bolalar", "Mistika"],
    desc: "Masha bolalar qo'rqadigan narsalar haqida kulgili «dahshatli» hikoyalar so'zlaydi va qo'rquvni yengishni o'rgatadi.",
    added: "2026-12-09",
    episodes: eps([["1–5-qismlar", "iDVe7enu0EA"], ["21–26-qismlar", "knh__ssQWHw"], ["Eng yaxshi qismlar (to'plam)", "rXaRDEk4uME"]])
  },
  {
    id: "smeshariki-filmy",
    title: "Smeshariki: filmlar",
    alt: "Смешарики. Полнометражные фильмы",
    type: "multfilm", format: "Film",
    year: 2011,
    age: "6+", lang: "Rus tilida", studio: "Riki",
    genres: ["Komediya", "Sarguzasht", "Bolalar"],
    desc: "Sevimli dumaloq qahramonlarning katta ekran uchun yaratilgan to'liq metrajli multfilmlari: Krosh va do'stlarining katta shahardagi, sirli ajdaho izidan va o'tmishdagi sarguzashtlari.",
    added: "2026-12-09",
    episodes: eps([["Boshlanishi (2011)", "AlR0fQsm83Y"], ["Oltin ajdaho afsonasi (2016)", "xfFu4P2FZZc"], ["Dejavyu (2018)", "1vBgKm9qhhM"]])
  },
  {
    id: "ivan-tsarevich",
    title: "Ivan Tsarevich va Kulrang Bo'ri",
    alt: "Иван Царевич и Серый Волк",
    type: "multfilm", format: "Film",
    year: 2013,
    age: "6+", lang: "Rus tilida", studio: "Melnitsa",
    genres: ["Komediya", "Sarguzasht", "Ertak"],
    desc: "Sodda Ivan Tsarevich, ayyor lekin vafodor Kulrang Bo'ri va go'zal Vasilisa ertaklar olamidagi kulgili sarguzashtlarga chiqadi. «Melnitsa» studiyasining to'liq metrajli multfilmlari.",
    added: "2026-12-09",
    episodes: eps([["2-film (2013)", "COGuhHINJ2E"], ["3-film (2016)", "ssQJv02aG9E"]])
  },
  {
    id: "tsarevny",
    title: "Malikalar",
    alt: "Царевны",
    type: "multfilm", format: "Serial",
    year: 2018, status: "ongoing",
    age: "0+", lang: "Rus tilida",
    genres: ["Fantastika", "Bolalar", "Sarguzasht"],
    desc: "Sehrli Divnogorye o'lkasida yashovchi malika-qizlar sehrgarlikni o'rganadi, bir-biriga yordam beradi va quvnoq sarguzashtlarga duch keladi.",
    added: "2026-12-09",
    episodes: eps([["1-mavsum, 1–13-qismlar", "mb3QMKbxzdA"], ["1-mavsum, 14–26-qismlar", "ELCx7ed6hd4"]])
  },
  {
    id: "skazochny-patrul",
    title: "Ertak patruli",
    alt: "Сказочный патруль",
    type: "multfilm", format: "Serial",
    year: 2016, status: "ongoing",
    age: "6+", lang: "Rus tilida", studio: "Parovoz",
    genres: ["Fantastika", "Sarguzasht", "Bolalar"],
    desc: "To'rt dugona — Alyonka, Varya, Masha va Snejka — sehrli kuchlarga ega bo'lib, ertak dunyosi va oddiy odamlar dunyosi o'rtasidagi tinchlikni qo'riqlaydi.",
    added: "2026-12-09",
    episodes: eps([["1-mavsum (to'liq)", "GXKk8_B9bUk"]])
  },
  {
    id: "mi-mi-mishki",
    title: "Mi-mi-mishki",
    alt: "Ми-ми-мишки",
    type: "multfilm", format: "Serial",
    year: 2015, status: "ongoing",
    age: "0+", lang: "Rus tilida", studio: "Toonbox",
    genres: ["Komediya", "Bolalar", "Sarguzasht"],
    desc: "Ayiqchalar Kesha va Tuchka o'rmondagi do'stlari bilan birga ixtirolar qiladi, kashfiyotlar ochadi va do'stlikning qadrini o'rganadi.",
    added: "2026-12-09",
    episodes: eps([["Barcha qismlar ketma-ket", "glaiaZaJDsg"]])
  },
  {
    id: "buba",
    title: "Buba",
    alt: "Буба",
    type: "multfilm", format: "Serial",
    year: 2014, status: "ongoing",
    age: "0+", lang: "So'zsiz",
    genres: ["Komediya", "Bolalar"],
    desc: "Qiziquvchan jajji mavjudot Buba yo'lida uchragan har bir narsani o'rganadi. Multfilmda so'z yo'q — u har qanday tildagi bolalarga tushunarli.",
    added: "2026-12-09",
    episodes: eps([["1–63-qismlar", "lqAkiV-Ku5A"], ["1-mavsum (to'liq)", "ukWAws8zcvM"]])
  },
  {
    id: "malyshariki",
    title: "Malishariki",
    alt: "Малышарики",
    type: "multfilm", format: "Serial",
    year: 2015, status: "ongoing",
    age: "0+", lang: "Rus tilida", studio: "Riki",
    genres: ["Ta'limiy", "Bolalar"],
    desc: "Smeshariki qahramonlarining eng kichiklari — eng yosh tomoshabinlarga ranglar, shakllar va atrofdagi dunyoni o'rgatuvchi multserial.",
    added: "2026-12-09",
    episodes: eps([["1-mavsum, 1–13-qismlar", "LqJAJ8G1T3g"], ["Yangi qismlar (to'plam)", "zPdg6th7u44"]])
  },
  {
    id: "oranzhevaya-korova",
    title: "To'q sariq sigir",
    alt: "Оранжевая корова",
    type: "multfilm", format: "Serial",
    year: 2018, status: "ongoing",
    age: "0+", lang: "Rus tilida", studio: "Soyuzmultfilm",
    genres: ["Bolalar", "Oilaviy", "Komediya"],
    desc: "Quvnoq to'q sariq sigirlar oilasi va ularning sho'x bolalari haqida «Soyuzmultfilm»ning eng kichik tomoshabinlar uchun multseriali.",
    added: "2026-12-09",
    episodes: eps([["1–10-qismlar", "jDz5RvkRsqU"], ["Barcha qismlar ketma-ket", "VaVGCNr34Cc"]])
  },
  {
    id: "tima-i-toma",
    title: "Tima va Toma",
    alt: "Тима и Тома",
    type: "multfilm", format: "Serial",
    year: 2015, status: "ongoing",
    age: "0+", lang: "Rus tilida", studio: "Riki",
    genres: ["Bolalar", "Komediya"],
    desc: "Ikki do'st — Tima va Toma — Pryaniki posyolkasida yashaydi va har kuni yangi o'yinlar, kashfiyotlar va kulgili voqealarga duch keladi.",
    added: "2026-12-09",
    episodes: eps([["Birinchi qismlar (to'plam)", "NkilVYIIvUo"], ["2-mavsum (to'liq)", "mwfGB9rj_dg"]])
  },
  {
    id: "kot-leopold",
    title: "Leopold mushuk: yangi sarguzashtlar",
    alt: "Кот Леопольд. Новые приключения",
    type: "multfilm", format: "Serial",
    status: "ongoing",
    age: "0+", lang: "Rus tilida",
    genres: ["Bolalar", "Komediya"],
    desc: "Mehribon mushuk Leopold va sho'x sichqonchalar haqidagi mashhur multfilmning yangi qismlari: «Bolalar, keling, ahil yashaylik!»",
    added: "2026-12-09",
    episodes: eps([["Eng yaxshi 10 qism (to'plam)", "QemguQrrVOY"], ["Yangi qismlar (to'plam)", "5dngh05Sjng"]])
  },

  /* ----- Boshqa mamlakatlar multfilmlari (rus tilida) ----- */
  {
    id: "miraculous",
    title: "Ledi Bag va Super-Mushuk",
    alt: "Леди Баг и Супер-Кот",
    type: "multfilm", format: "Serial",
    year: 2015, status: "ongoing",
    age: "6+", lang: "Rus tilida", studio: "Zagtoon",
    genres: ["Sarguzasht", "Fantastika", "Komediya"],
    desc: "Parijlik o'quvchilar Marinet va Adrien yashirincha super-qahramonlarga — Ledi Bag va Super-Mushukka aylanib, shaharni yovuz kuchlardan himoya qiladi.",
    added: "2026-12-09",
    episodes: eps([["5-mavsum (to'plam)", "7pnB76MkFjI"], ["Maxsus son: London (to'plam)", "9W3qO6I2rE0"]])
  },
  {
    id: "robocar-poli",
    title: "Robokar Poli",
    alt: "Робокар Поли",
    type: "multfilm", format: "Serial",
    year: 2011, status: "ongoing",
    age: "0+", lang: "Rus tilida", studio: "Roi Visual",
    genres: ["Bolalar", "Ta'limiy", "Sarguzasht"],
    desc: "Qutqaruvchi mashina-robotlar — Poli, Ember, Roy va Xeli — muammoga tushganlarga yordam beradi va bolalarga xavfsizlik qoidalarini o'rgatadi.",
    added: "2026-12-09",
    episodes: eps([["Yangi sarguzashtlar (to'plam)", "gOvfofs2_P4"], ["O'rmondagi sarguzashtlar (to'plam)", "4Hp5yOdKSfY"]])
  },
  {
    id: "tayo",
    title: "Kichkina avtobus Tayo",
    alt: "Приключения Тайо",
    type: "multfilm", format: "Serial",
    year: 2010, status: "ongoing",
    age: "0+", lang: "Rus tilida", studio: "Iconix",
    genres: ["Bolalar", "Komediya", "Ta'limiy"],
    desc: "Kichkina ko'k avtobus Tayo va uning do'stlari — Rogi, Lani va Gani — katta shahar ko'chalarida har kuni yangi narsalarni o'rganadi.",
    added: "2026-12-09",
    episodes: eps([["4-mavsum, 21–26-qismlar", "F-oSu-Pvk0M"], ["5-mavsum, 14–26-qismlar", "ot7m8jlgEVg"]])
  },
  {
    id: "pororo",
    title: "Pingvincha Pororo",
    alt: "Пингвинёнок Пороро",
    type: "multfilm", format: "Serial",
    year: 2003, status: "ongoing",
    age: "0+", lang: "Rus tilida", studio: "Iconix",
    genres: ["Bolalar", "Komediya", "Sarguzasht"],
    desc: "Qorli o'rmonda yashovchi qiziquvchan pingvincha Pororo va uning do'stlari birga o'ynab, do'stlik va yordamning qadrini o'rganadi.",
    added: "2026-12-09",
    episodes: eps([["1-mavsum (to'liq)", "G3kDO0gYpYU"], ["3-mavsum (to'liq)", "7I1BKO7wq6Y"], ["5-mavsum (to'liq)", "RudCmNxtjpc"]])
  },
  {
    id: "super-wings",
    title: "Super Qanotlar",
    alt: "Супер Крылья",
    type: "multfilm", format: "Serial",
    year: 2015, status: "ongoing",
    age: "0+", lang: "Rus tilida",
    genres: ["Bolalar", "Sarguzasht", "Ta'limiy"],
    desc: "Samolyot-robot Jett dunyoning turli burchaklaridagi bolalarga posilkalar yetkazadi va do'stlari bilan birga har bir mamlakat haqida qiziq narsalarni ko'rsatadi.",
    added: "2026-12-09",
    episodes: eps([["3-mavsum, 1–10-qismlar", "EKESj8SNlnU"], ["3-mavsum, 11–20-qismlar", "6fsNP22Yuk0"], ["4-mavsum, 11–20-qismlar", "R7eXQZE5Onw"]])
  },

  /* ----- O'zbek multfilmlari ----- */
  {
    id: "bek-va-lola",
    title: "Bek va Lola",
    alt: "Бек и Лола",
    type: "multfilm", format: "Serial",
    status: "ongoing",
    age: "0+", lang: "O'zbek tilida",
    genres: ["Bolalar", "Ta'limiy"],
    desc: "Bek va Lola haqidagi qisqa o'zbekcha multfilmlar: ranglar, tozalik, badantarbiya va boshqa foydali narsalarni o'yin orqali o'rgatadi.",
    added: "2026-12-09",
    episodes: eps([
      ["Ranglar", "2uAZq1tl9IY"], ["Muzqaymoq", "QCVd1f_5uJQ"], ["Badantarbiya", "zt-onoQ3cCo"], ["Vohu-voh", "HCws1uIdw1c"],
      ["Toza qo'llar", "g7Km27hLJ5E"], ["Ertaklar", "ZNApJgjfD-Y"], ["Qo'zichoq", "ss8FkX4WU_w"]
    ])
  },
  {
    id: "astir-multfilmlari",
    title: "Astir multfilmlari",
    alt: "Мультфильмы студии Astir",
    type: "multfilm", format: "Serial",
    age: "0+", lang: "O'zbek tilida", studio: "Astir",
    genres: ["Ertak", "Bolalar", "Tarixiy"],
    desc: "«Astir» animatsiya studiyasining o'zbekcha multfilmlari: xalq ertaklari va buyuk ajdodlarimizning bolaligi haqidagi hikoyalar.",
    added: "2026-12-09",
    episodes: eps([["Zumrad va Qimmat", "aY6Hye3iSnI"], ["Aqlli qizaloq", "sa66NN9CRK4"], ["Mirzo Ulug'bek bolaligi", "ssR3IK41Bog"]])
  },
  {
    id: "eko-qahramonlar",
    title: "Eko qahramonlar",
    alt: "Эко-герои",
    type: "multfilm", format: "Serial",
    status: "ongoing",
    age: "0+", lang: "O'zbek tilida", studio: "Astir",
    genres: ["Bolalar", "Ta'limiy"],
    desc: "Tabiatni asrash haqidagi o'zbek animatsion seriali: jajji qahramonlar atrof-muhitni toza saqlash va tabiatga mehr bilan munosabatda bo'lishni o'rgatadi.",
    added: "2026-12-09",
    episodes: eps([["1–7-qismlar", "GuHbdUZwlLk"]])
  },
  {
    id: "avtosarguzashtlar",
    title: "Avtosarguzashtlar",
    alt: "Автоприключения",
    type: "multfilm", format: "Serial",
    status: "ongoing",
    age: "0+", lang: "O'zbek tilida", studio: "Astir",
    genres: ["Bolalar", "Sarguzasht"],
    desc: "Quvnoq mashina-qahramonlarning sarguzashtlari haqidagi o'zbekcha animatsion serial.",
    added: "2026-12-09",
    episodes: eps([["7–18-qismlar", "T_HcLB0nmVY"]])
  },
  {
    id: "yashil-makon",
    title: "Yashil Makon",
    alt: "Зелёный край",
    type: "multfilm", format: "Serial",
    status: "ongoing",
    age: "0+", lang: "O'zbek tilida",
    genres: ["Bolalar", "Ta'limiy"],
    desc: "Tabiatni asrash, tozalik va elektr energiyasini tejash haqida bolalarga mo'ljallangan o'zbekcha multserial.",
    added: "2026-12-09",
    episodes: eps([["1–5-qismlar", "cnCDU6W0pfU"]])
  },
  {
    id: "rustam-va-said",
    title: "Rustam va Said",
    alt: "Рустам и Саид",
    type: "multfilm", format: "Serial",
    status: "ongoing",
    age: "0+", lang: "O'zbek tilida",
    genres: ["Bolalar", "Sarguzasht"],
    desc: "Do'stlar Rustam va Saidning sarguzashtlari: yangi uchrashuvlar, kutilmagan voqealar va qiziqarli sinovlar.",
    added: "2026-12-09",
    episodes: eps([["1–3-qismlar", "pyI5xhDbOKQ"]])
  },

  /* ----- O'zbek filmlari (Uzbekkino / RizaNova rasmiy kanali) ----- */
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
  },
  {
    id: "mahallada-duv-duv-gap",
    title: "Mahallada duv-duv gap",
    alt: "Об этом говорит вся махалля",
    type: "kino", format: "Film", versions: true,
    year: 1960,
    age: "6+", lang: "O'zbek tilida", studio: "O'zbekfilm",
    genres: ["Komediya", "Romantika"],
    desc: "Toshkentning eski mahallalaridan birida quruvchilar oilalari yashaydi. Maktabni endigina bitirgan Sayyora oilasidan yashirincha zavodga ishga kiradi va butun mahallada «duv-duv gap» boshlanadi. Rejissyor: Shuhrat Abbosov.",
    featured: true, added: "2026-12-09",
    episodes: eps([["O'zbek tilida", "BzZu2ZvjmjE"], ["Rus tilida", "AWM2GRS5RrQ"], ["Yana mahallada duv-duv gap (davomi)", "Idr2h3Hyp9o"]])
  },
  {
    id: "toshkent-non-shahri",
    title: "Toshkent — non shahri",
    alt: "Ташкент — город хлебный",
    type: "kino", format: "Film", versions: true,
    year: 1968,
    age: "12+", lang: "O'zbek tilida", studio: "O'zbekfilm",
    genres: ["Drama", "Tarixiy", "Sarguzasht"],
    desc: "1921-yil. Volgabo'yida dahshatli ocharchilik boshlanadi. Bola Misha Dodonov oilasini qutqarish uchun non izlab uzoq Toshkentga yo'l oladi. Aleksandr Neverov qissasi asosida. Rejissyor: Shuhrat Abbosov.",
    added: "2026-12-09",
    episodes: eps([["O'zbek tilida", "k21qjJ2bMd4"], ["Rus tilida", "1XX8RhmGtoE"]])
  },
  {
    id: "sen-yetim-emassan",
    title: "Sen yetim emassan",
    alt: "Ты не сирота",
    type: "kino", format: "Film", versions: true,
    year: 1962,
    age: "6+", lang: "O'zbek tilida", studio: "O'zbekfilm",
    genres: ["Drama", "Tarixiy", "Oilaviy"],
    desc: "Real voqealar asosida: urush yillarida toshkentlik temirchi Shoahmad Shomahmudov va rafiqasi Bahri Akramova turli millatga mansub 14 nafar yetim bolani farzandlikka oladi. Rejissyor: Shuhrat Abbosov.",
    added: "2026-12-09",
    episodes: eps([["O'zbek tilida", "HcVdd4jdQzk"], ["Rus tilida", "XecZ-_oCL4M"]])
  },
  {
    id: "otgan-kunlar",
    title: "O'tgan kunlar",
    alt: "Минувшие дни",
    type: "kino", format: "Film",
    year: 1969,
    age: "12+", lang: "O'zbek tilida", studio: "O'zbekfilm",
    genres: ["Drama", "Tarixiy", "Romantika"],
    desc: "Abdulla Qodiriyning mashhur romani asosida: XIX asr Turkistonida bir-birini chin dildan sevgan Otabek va Kumushning fojiali taqdiri. Rejissyor: Yo'ldosh A'zamov.",
    added: "2026-12-09",
    youtube: ytLink("b7ahyss6ajo")
  },
  {
    id: "mehrobdan-chayon",
    title: "Mehrobdan chayon",
    alt: "Скорпион из алтаря",
    type: "kino", format: "Film",
    age: "12+", lang: "O'zbek tilida", studio: "O'zbekfilm",
    genres: ["Drama", "Tarixiy", "Romantika"],
    desc: "Abdulla Qodiriy romani asosida: Qo'qon xonligi davrida iste'dodli mirza Anvar va Ra'no muhabbatining og'ir taqdiri. Rejissyor: Yo'ldosh A'zamov.",
    added: "2026-12-09",
    youtube: ytLink("aVffpmTwfps")
  },
  {
    id: "abdullajon",
    title: "Abdullajon",
    alt: "Абдулладжан",
    type: "kino", format: "Film",
    year: 1991,
    age: "6+", lang: "O'zbek tilida", studio: "O'zbekfilm",
    genres: ["Komediya", "Fantastika", "Oilaviy"],
    desc: "Qishloqqa kutilmaganda o'zga sayyoralik mehmon tushib qoladi. Uni topib olgan Bozorboy mehmonga Abdullajon deb ism qo'yadi va uyiga olib keladi. Rejissyor: Zulfiqor Musoqov.",
    added: "2026-12-09",
    youtube: ytLink("4JhASWD_NmI")
  },
  {
    id: "suyunchi",
    title: "Suyunchi",
    alt: "Суюнчи",
    type: "kino", format: "Film",
    year: 1982,
    age: "6+", lang: "O'zbek tilida", studio: "O'zbekfilm",
    genres: ["Komediya", "Oilaviy"],
    desc: "Kichik qishloqda o'g'li, kelini va o'nta o'g'il nevarasi bilan yashovchi Anzirat ona haqida. Qattiqqo'lligi uchun qishloqdoshlari uni «General buvi» deb atashadi. Rejissyor: Melis Abzalov.",
    added: "2026-12-09",
    youtube: ytLink("uiL7efSDc4o")
  },
  {
    id: "kelinlar-qozgoloni",
    title: "Kelinlar qo'zg'oloni",
    alt: "Бунт невесток",
    type: "kino", format: "Film",
    year: 1985,
    age: "6+", lang: "O'zbek tilida", studio: "O'zbekfilm",
    genres: ["Komediya", "Oilaviy"],
    desc: "Katta oilaning boshida turgan dono va qattiqqo'l qaynona Farmon-bibi va uning kelinlari o'rtasidagi kulgili voqealar. Rejissyor: Melis Abzalov.",
    added: "2026-12-09",
    youtube: ytLink("PbDfeYRYcns")
  },
  {
    id: "yor-yor",
    title: "Yor-yor",
    alt: "Ёр-ёр",
    type: "kino", format: "Film",
    year: 1964,
    age: "6+", lang: "O'zbek tilida", studio: "O'zbekfilm",
    genres: ["Komediya", "Romantika", "Musiqiy"],
    desc: "Baxtiyor televizorda ko'rgan qizga oshiq bo'lib qoladi va otasi bilan birga uni izlab respublika bo'ylab safarga chiqadi. Yo'lda ularni kulgili va qayg'uli sarguzashtlar kutadi.",
    added: "2026-12-09",
    youtube: ytLink("sNALTa1aEO8")
  },
  {
    id: "maftuningman",
    title: "Maftuningman",
    alt: "Я тобой очарован",
    type: "kino", format: "Film",
    year: 1958,
    age: "0+", lang: "O'zbek tilida", studio: "O'zbekfilm",
    genres: ["Komediya", "Musiqiy", "Romantika"],
    desc: "Ikki kinochi musiqiy film uchun aktyorlar izlab O'zbekistonning turli viloyatlarini kezadi va har qadamda iste'dodli odamlarni uchratadi.",
    added: "2026-12-09",
    youtube: ytLink("KQqVQIk1Hyc")
  },
  {
    id: "meshpolvon",
    title: "Dahshatli Meshpolvon",
    alt: "Ужасный Мешпалван",
    type: "kino", format: "Film",
    year: 1995,
    age: "6+", lang: "O'zbek tilida",
    genres: ["Komediya", "Sarguzasht", "Ertak"],
    desc: "O'zbekiston xalq shoiri Anvar Obidjon asari asosida: Meshpolvonning podsho Sepkilshohga qarshi kurashi haqida sarguzasht-komediya. Rejissyor: Melis Abzalov.",
    added: "2026-12-09",
    youtube: ytLink("m-6Aiwqzis4")
  },
  {
    id: "nafosat",
    title: "Nafosat",
    alt: "Нежность",
    type: "kino", format: "Film",
    year: 1966,
    age: "12+", lang: "Rus tilida", studio: "O'zbekfilm",
    genres: ["Drama", "Romantika"],
    desc: "Umumiy qahramonlar bilan bog'langan uchta novella — «Sanjar», «Lena», «Mamura»: toshkentlik o'smirlarning bolalikdan kattalar hayotiga o'tishi haqida lirik film. Rejissyor: Elyor Ishmuhamedov.",
    added: "2026-12-09",
    youtube: ytLink("W6ceY8YKC6A")
  },
  {
    id: "101-reys",
    title: "101-reys",
    alt: "Рейс 101",
    type: "kino", format: "Film",
    year: 2021,
    age: "12+", lang: "O'zbek tilida",
    genres: ["Drama", "Tarixiy"],
    desc: "Real voqealar asosida: 2001-yil 11-sentyabr kuni Nyu-Yorkdagi terakt paytida havoda bo'lgan o'zbek uchuvchilari Z. Saidazimov va B. Asatulloyevning oqilona va qat'iy qarorlari haqida.",
    added: "2026-12-09",
    youtube: ytLink("uD2L0CmWwnM")
  },
  {
    id: "ibrat",
    title: "Ibrat",
    alt: "Ибрат",
    type: "kino", format: "Film",
    age: "12+", lang: "O'zbek tilida",
    genres: ["Tarixiy", "Drama"],
    desc: "Ma'rifatparvar shoir va olim Is'hoqxon Ibratning hayoti: XIX asr oxiri — XX asr boshlarida u butun umrini ilm-fan va xalq ma'rifatiga bag'ishlaydi.",
    added: "2026-12-09",
    youtube: ytLink("g6H815au34E")
  },
  {
    id: "bahodir-yalangtosh",
    title: "Bahodir Yalang'to'sh",
    alt: "Бахадур Ялангтуш",
    type: "kino", format: "Film",
    age: "12+", lang: "O'zbek tilida",
    genres: ["Tarixiy", "Drama", "Jangari"],
    desc: "Registon majmuasi bunyodkori, Samarqand hokimi va sarkarda Bahodir Yalang'to'shning hayoti, harbiy mahorati va saroy fitnalari haqida tarixiy film. Rejissyor: Jahongir Ahmedov.",
    added: "2026-12-09",
    youtube: ytLink("lCQmbZaLYC8")
  },
  {
    id: "elparvar",
    title: "Elparvar",
    alt: "Элпарвар",
    type: "kino", format: "Film",
    age: "12+", lang: "O'zbek tilida",
    genres: ["Drama", "Tarixiy"],
    desc: "O'smir yigit buyuk sarkarda Jaloliddin Manguberdi jasoratidan ilhomlanadi, qalbida vatanparvarlik tuyg'usi uyg'onib, ezgu ishlarga qo'l uradi. Rejissyor: Abduvohid G'aniyev.",
    added: "2026-12-09",
    youtube: ytLink("J3niRb6kSi0")
  },
  {
    id: "berlin-oqqorgon",
    title: "Berlin — Oqqo'rg'on",
    alt: "Берлин — Аккурган",
    type: "kino", format: "Film",
    age: "12+", lang: "O'zbek tilida",
    genres: ["Drama", "Tarixiy", "Romantika"],
    desc: "Ikkinchi jahon urushi qatnashchisi bo'lgan o'zbekistonliklar xotirasiga bag'ishlangan film. Voqealar urushdan oldingi yillarda va bugungi kunda — Berlin, Moskva va Oqqo'rg'on qishlog'ida kechadi.",
    added: "2026-12-09",
    youtube: ytLink("MoHwLDF9rC4")
  },
  {
    id: "mening-mahallam",
    title: "Mening mahallam",
    alt: "Моя махалля",
    type: "kino", format: "Film",
    year: 2025,
    age: "12+", lang: "O'zbek tilida",
    genres: ["Komediya", "Oilaviy"],
    desc: "Tajribali mahalla oqsoqoli Hikmat ota va qo'ni-qo'shnilar hayotidan kulgili voqealar: mehr-oqibat, yaxshi-yomon kunda bir-biriga yelkadosh bo'lish haqida.",
    added: "2026-12-09",
    youtube: ytLink("-KbhLR5fLOE")
  },
  {
    id: "soqoqdagi-sarguzasht",
    title: "So'qoqdagi sarguzasht",
    alt: "Приключение в Сукоке",
    type: "kino", format: "Film",
    year: 2025,
    age: "12+", lang: "O'zbek tilida",
    genres: ["Komediya"],
    desc: "Haqiqiy voqea asosida: qarz olib quyonchilik bilan shug'ullangan, ukalariga yordam bergan va butun respublikaga tanilgan yosh yigit haqida komediya.",
    added: "2026-12-09",
    youtube: ytLink("ChVhICrENmM")
  },
  {
    id: "bir-kunlik-toy",
    title: "Bir kunlik to'y",
    alt: "Свадьба за один день",
    type: "kino", format: "Film",
    age: "12+", lang: "O'zbek tilida",
    genres: ["Komediya", "Oilaviy"],
    desc: "Oila oqsoqolining iltimosiga ko'ra to'yni bor-yo'g'i bir kunda tashkil qilish kerak — tayyorgarlik kulgili sarguzashtga aylanadi. Rejissyor: Shohruh Rasulov.",
    added: "2026-12-09",
    youtube: ytLink("jAjIWJiHOXo")
  },
  {
    id: "quyonyurak",
    title: "Quyonyurak",
    alt: "Заячье сердце",
    type: "kino", format: "Film",
    age: "6+", lang: "O'zbek tilida", studio: "O'zbektelefilm",
    genres: ["Bolalar", "Komediya", "Maktab"],
    desc: "Yangi sinfdoshlari qo'rqoq Jasurni tasodifan mard qahramon deb o'ylab qolishadi va asta-sekin Jasurning o'zi ham bunga ishona boshlaydi. Ammo bu maktab bezorilari Ali va Valiga yoqmaydi.",
    added: "2026-12-09",
    youtube: ytLink("23eTH3ylgKY")
  },
  {
    id: "kichkina-izquvar",
    title: "Kichkina izquvar",
    alt: "Маленький сыщик",
    type: "kino", format: "Film",
    year: 2016,
    age: "6+", lang: "O'zbek tilida", studio: "O'zbektelefilm",
    genres: ["Bolalar", "Detektiv", "Sarguzasht"],
    desc: "Bolalar va o'smirlar uchun detektiv-sarguzasht film. «Yoshlar» telekanali buyurtmasi bilan suratga olingan. Ssenariy muallifi: Sarvar Karimov.",
    added: "2026-12-09",
    youtube: ytLink("MndIDnhHnY0")
  },
  {
    id: "ajinatepa-siri",
    title: "Ajinatepa siri",
    alt: "Тайна Аджинатепа",
    type: "kino", format: "Film",
    year: 2017,
    age: "6+", lang: "O'zbek tilida", studio: "O'zbektelefilm",
    genres: ["Bolalar", "Detektiv", "Sarguzasht"],
    desc: "Bolalar va o'smirlar uchun detektiv-sarguzasht film. «Yoshlar» telekanali buyurtmasi bilan suratga olingan. Ssenariy muallifi: Sarvar Karimov.",
    added: "2026-12-09",
    youtube: ytLink("xgPqJKewQpo")
  },

  /* ----- Rus kinolari (Mosfilm, Gorkiy kinostudiyasi, Lenfilm) ----- */
  {
    id: "gostya-iz-budushchego",
    title: "Kelajakdan kelgan mehmon",
    alt: "Гостья из будущего",
    type: "kino", format: "Serial",
    year: 1985, status: "finished", total: 5,
    age: "6+", lang: "Rus tilida", studio: "Gorkiy kinostudiyasi",
    genres: ["Ilmiy-fantastika", "Sarguzasht", "Bolalar"],
    desc: "Maktab o'quvchisi Kolya Gerasimov tasodifan vaqt mashinasi orqali XXI asrga tushib qoladi va kosmik qaroqchilardan qochayotgan qiz Alisa Seleznyova bilan tanishadi. Kir Bulichyov asari asosida. Rejissyor: Pavel Arsenov.",
    featured: true, added: "2026-12-09",
    episodes: eps([["1-qism", "1iueT80-R48"], ["2-qism", "TU0fwHhUrhY"], ["3-qism", "jbajZzh0au4"], ["4-qism", "uVyG0-x_9wI"], ["5-qism", "TPAr61rZhXw"]])
  },
  {
    id: "kin-dza-dza",
    title: "Kin-dza-dza!",
    alt: "Кин-дза-дза!",
    type: "kino", format: "Film",
    year: 1986,
    age: "12+", lang: "Rus tilida", studio: "Mosfilm",
    genres: ["Ilmiy-fantastika", "Komediya"],
    desc: "Moskvalik prorab Vladimir Mashkov va talaba Gedevan g'alati qurilmaning tugmasini bosib, bir zumda cho'l sayyora Plyukga tushib qoladi. Rejissyor: Georgiy Daneliya.",
    added: "2026-12-09",
    youtube: ytLink("EYHv8eJrW2Y")
  },
  {
    id: "mimino",
    title: "Mimino",
    alt: "Мимино",
    type: "kino", format: "Film",
    year: 1977,
    age: "12+", lang: "Rus tilida", studio: "Mosfilm",
    genres: ["Komediya", "Drama"],
    desc: "Gruziyalik vertolyot uchuvchisi Valiko Mizandari («Mimino») katta samolyotlarda uchishni orzu qilib Moskvaga keladi va u yerda armanistonlik haydovchi Rubik bilan do'stlashadi. Rejissyor: Georgiy Daneliya.",
    added: "2026-12-09",
    youtube: ytLink("P4k2LNPRV-0")
  },
  {
    id: "afonya",
    title: "Afonya",
    alt: "Афоня",
    type: "kino", format: "Film",
    year: 1975,
    age: "12+", lang: "Rus tilida", studio: "Mosfilm",
    genres: ["Komediya", "Drama"],
    desc: "Beparvo santexnik Afanasiy Borshchov ishda ham, hayotda ham o'z yo'lini topa olmaydi — toki unga chin dildan mehr qo'ygan qiz Katya uchramaguncha. Rejissyor: Georgiy Daneliya.",
    added: "2026-12-09",
    youtube: ytLink("L9HATyYkZLs")
  },
  {
    id: "osenniy-marafon",
    title: "Kuzgi marafon",
    alt: "Осенний марафон",
    type: "kino", format: "Film",
    year: 1979,
    age: "12+", lang: "Rus tilida", studio: "Mosfilm",
    genres: ["Komediya", "Drama"],
    desc: "Tarjimon Buzikin rafiqasi va sevgilisi o'rtasida yugurib, hech kimga «yo'q» deya olmaydi — uning hayoti cheksiz kuzgi marafonga aylanadi. Rejissyor: Georgiy Daneliya.",
    added: "2026-12-09",
    youtube: ytLink("deEuVTAAzbg")
  },
  {
    id: "ne-goryuy",
    title: "Qayg'urma!",
    alt: "Не горюй!",
    type: "kino", format: "Film",
    year: 1969,
    age: "12+", lang: "Rus tilida", studio: "Mosfilm",
    genres: ["Komediya", "Drama"],
    desc: "XIX asr oxiri Gruziyasi. Yosh shifokor Benjamin Glonti o'qishdan so'ng tug'ilgan shaharchasiga qaytadi, u yerda uni kulgili va g'amgin voqealar kutadi. Rejissyor: Georgiy Daneliya.",
    added: "2026-12-09",
    youtube: ytLink("M6KxVntypo4")
  },
  {
    id: "ya-shagayu-po-moskve",
    title: "Moskva bo'ylab kezaman",
    alt: "Я шагаю по Москве",
    type: "kino", format: "Film",
    year: 1963,
    age: "6+", lang: "Rus tilida", studio: "Mosfilm",
    genres: ["Komediya", "Romantika"],
    desc: "Sibirlik yosh yozuvchi Volodya Moskvaga keladi va bir yozgi kun ichida yangi do'stlar orttiradi. Rejissyor: Georgiy Daneliya.",
    added: "2026-12-09",
    youtube: ytLink("vbjs5zfxDMs")
  },
  {
    id: "garazh",
    title: "Garaj",
    alt: "Гараж",
    type: "kino", format: "Film",
    year: 1979,
    age: "12+", lang: "Rus tilida", studio: "Mosfilm",
    genres: ["Komediya"],
    desc: "Garaj kooperativi yig'ilishida kimdir garajsiz qolishi kerakligi ma'lum bo'ladi va majlis tungacha cho'zilgan qizg'in bahsga aylanadi. Rejissyor: Eldar Ryazanov.",
    added: "2026-12-09",
    youtube: ytLink("Xqsa4u00GXM")
  },
  {
    id: "beregis-avtomobilya",
    title: "Avtomobildan ehtiyot bo'ling",
    alt: "Берегись автомобиля",
    type: "kino", format: "Film",
    year: 1966,
    age: "12+", lang: "Rus tilida", studio: "Mosfilm",
    genres: ["Komediya", "Jinoyat"],
    desc: "Kamtar sug'urta agenti Yuriy Detochkin poraxo'rlarning mashinalarini o'g'irlab, pulini bolalar uylariga o'tkazadi. Uni esa do'sti — tergovchi Podberyozovikov ta'qib qiladi. Rejissyor: Eldar Ryazanov.",
    added: "2026-12-09",
    youtube: ytLink("PGr-NddVue0")
  },
  {
    id: "gusarskaya-ballada",
    title: "Gusarlar balladasi",
    alt: "Гусарская баллада",
    type: "kino", format: "Film",
    year: 1962,
    age: "6+", lang: "Rus tilida", studio: "Mosfilm",
    genres: ["Komediya", "Tarixiy", "Romantika"],
    desc: "1812-yil. Yigit qiyofasiga kirgan jasur qiz Shurochka Azarova Napoleonga qarshi urushga gusar bo'lib jo'naydi. Rejissyor: Eldar Ryazanov.",
    added: "2026-12-09",
    youtube: ytLink("929O4WzLRDg")
  },
  {
    id: "vokzal-dlya-dvoih",
    title: "Ikki kishilik vokzal",
    alt: "Вокзал для двоих",
    type: "kino", format: "Film",
    year: 1982,
    age: "12+", lang: "Rus tilida", studio: "Mosfilm",
    genres: ["Drama", "Romantika"],
    desc: "Poyezddan qolib ketgan pianinochi Platon vokzal restoranida qo'pol ofitsiantka Vera bilan janjallashib qoladi, ammo bu uchrashuv ikkalasining hayotini o'zgartiradi. Rejissyor: Eldar Ryazanov.",
    added: "2026-12-09",
    youtube: ytLink("3g-p1d8H02o")
  },
  {
    id: "lyubov-i-golubi",
    title: "Muhabbat va kaptarlar",
    alt: "Любовь и голуби",
    type: "kino", format: "Film",
    year: 1984,
    age: "12+", lang: "Rus tilida", studio: "Mosfilm",
    genres: ["Komediya", "Romantika", "Drama"],
    desc: "Qishloqlik Vasiliy kaptarlarni jonidan ortiq yaxshi ko'radi. Kurortda u sirli Raisa Zaxarovna bilan tanishib, oilasini tashlab ketadi — lekin yuragi uyda qolgan edi. Rejissyor: Vladimir Menshov.",
    added: "2026-12-09",
    youtube: ytLink("qYPVTBIgF7Q")
  },
  {
    id: "pokrovskie-vorota",
    title: "Pokrovskiy darvozasi",
    alt: "Покровские ворота",
    type: "kino", format: "Film",
    year: 1982,
    age: "12+", lang: "Rus tilida", studio: "Mosfilm",
    genres: ["Komediya", "Romantika"],
    desc: "1950-yillar Moskvasi. Kommunal kvartiradagi qo'shnilar — talaba Kostik, sobiq er-xotin va ularning yangi juftlari hayotidan kulgili va iliq voqealar. Rejissyor: Mixail Kozakov.",
    added: "2026-12-09",
    episodes: eps([["1-qism", "T-EM2avmxtQ"], ["2-qism", "PhxPonIglPc"]])
  },
  {
    id: "dvenadtsat-stulyev",
    title: "O'n ikki stul",
    alt: "Двенадцать стульев",
    type: "kino", format: "Film",
    year: 1971,
    age: "12+", lang: "Rus tilida", studio: "Mosfilm",
    genres: ["Komediya", "Sarguzasht"],
    desc: "Sobiq zodagon Kisa Vorobyaninov va ayyor Ostap Bender o'n ikki stuldan birida yashirilgan brilliantlarni qidirib, butun mamlakat bo'ylab sayohat qiladi. Ilf va Petrov romani asosida. Rejissyor: Leonid Gayday.",
    added: "2026-12-09",
    youtube: ytLink("P8t2dbJ7YXY")
  },
  {
    id: "sportloto-82",
    title: "Sportloto-82",
    alt: "Спортлото-82",
    type: "kino", format: "Film",
    year: 1982,
    age: "12+", lang: "Rus tilida", studio: "Mosfilm",
    genres: ["Komediya"],
    desc: "Yutuqli lotereya chiptasi ortidan quvgan dam oluvchilarning Qrim sohilidagi kulgili sarguzashtlari. Rejissyor: Leonid Gayday.",
    added: "2026-12-09",
    youtube: ytLink("FxWczA4ZgI4")
  },
  {
    id: "ne-mozhet-byt",
    title: "Bo'lishi mumkin emas!",
    alt: "Не может быть!",
    type: "kino", format: "Film",
    year: 1975,
    age: "12+", lang: "Rus tilida", studio: "Mosfilm",
    genres: ["Komediya"],
    desc: "Mixail Zoshchenko hikoyalari asosidagi uchta kulgili novella — 1920-yillar hayotidan. Rejissyor: Leonid Gayday.",
    added: "2026-12-09",
    youtube: ytLink("DZHXRy-FTuM")
  },
  {
    id: "samaya-obayatelnaya",
    title: "Eng maftunkor va jozibali",
    alt: "Самая обаятельная и привлекательная",
    type: "kino", format: "Film",
    year: 1985,
    age: "12+", lang: "Rus tilida", studio: "Mosfilm",
    genres: ["Komediya", "Romantika"],
    desc: "Kamtarin muhandis Nadya hamkasbi e'tiborini qozonishni orzu qiladi. Dugonasi Susanna unga psixologiya kitoblaridagi maslahatlar yordamida erkaklar qalbini zabt etishni o'rgatadi. Rejissyor: Gerald Bejanov.",
    added: "2026-12-09",
    youtube: ytLink("v7PbeasXUbM")
  },
  {
    id: "neulovimye-mstiteli",
    title: "Tutqich bermas qasoskorlar",
    alt: "Неуловимые мстители",
    type: "kino", format: "Film",
    year: 1966,
    age: "12+", lang: "Rus tilida", studio: "Mosfilm",
    genres: ["Sarguzasht", "Jangari", "Tarixiy"],
    desc: "Fuqarolar urushi yillari. To'rt nafar jasur o'smir — Danka, Valerka, Ksanka va Yashka — ataman Burnashning bandasiga qarshi kurashadi. Rejissyor: Edmond Keosayan.",
    added: "2026-12-09",
    episodes: eps([
      ["Tutqich bermas qasoskorlar (1966)", "3V0g1gM2P6o"], ["Tutqich bermaslarning yangi sarguzashtlari (1968)", "Lm6VVVkPm2s"],
      ["Rossiya imperiyasi toji, 1-qism (1971)", "68TA9nv0jbY"], ["Rossiya imperiyasi toji, 2-qism (1971)", "BhW4eunrxOU"]
    ])
  },
  {
    id: "ekipazh",
    title: "Ekipaj",
    alt: "Экипаж",
    type: "kino", format: "Film",
    year: 1979,
    age: "16+", lang: "Rus tilida", studio: "Mosfilm",
    genres: ["Drama", "Sarguzasht"],
    desc: "Uchuvchilarning shaxsiy hayoti va jasorati haqida. Zilziladan vayron bo'layotgan aeroportdan odamlarni olib chiqqan ekipaj shikastlangan samolyotni qutqarish uchun kurashadi. Rejissyor: Aleksandr Mitta.",
    added: "2026-12-09",
    youtube: ytLink("lgSl7D_vtEE")
  },
  {
    id: "ivanhoe",
    title: "Jasur ritsar Ayvengo haqida ballada",
    alt: "Баллада о доблестном рыцаре Айвенго",
    type: "kino", format: "Film",
    year: 1983,
    age: "12+", lang: "Rus tilida", studio: "Mosfilm",
    genres: ["Sarguzasht", "Tarixiy", "Jangari"],
    desc: "Valter Skott romani asosida: salib yurishidan qaytgan ritsar Ayvengo sha'nini tiklash va sevgilisi Rovenani himoya qilish uchun kurashadi. Rejissyor: Sergey Tarasov.",
    added: "2026-12-09",
    youtube: ytLink("dLFqELDuqXs")
  },
  {
    id: "ruslan-i-lyudmila",
    title: "Ruslan va Lyudmila",
    alt: "Руслан и Людмила",
    type: "kino", format: "Film",
    year: 1972,
    age: "6+", lang: "Rus tilida", studio: "Mosfilm",
    genres: ["Ertak", "Sarguzasht", "Fantastika"],
    desc: "Aleksandr Pushkin dostoni asosida: bahodir Ruslan to'y kechasi yovuz sehrgar Chernomor o'g'irlab ketgan malika Lyudmilani qutqarish uchun yo'lga chiqadi. Rejissyor: Aleksandr Ptushko.",
    added: "2026-12-09",
    episodes: eps([["1-qism", "hXz4dKq0Cps"], ["2-qism", "Cok-rzxbdiM"]])
  },
  {
    id: "skazka-o-tsare-saltane",
    title: "Shoh Saltan haqida ertak",
    alt: "Сказка о царе Салтане",
    type: "kino", format: "Film",
    year: 1966,
    age: "0+", lang: "Rus tilida", studio: "Mosfilm",
    genres: ["Ertak", "Oilaviy"],
    desc: "Pushkin ertagi asosida: shoh Saltanning rafiqasi va o'g'li Gvidon bochkada dengizga tashlanadi, ammo ular sehrli Oqqush-malika yordamida baxtini topadi. Rejissyor: Aleksandr Ptushko.",
    added: "2026-12-09",
    youtube: ytLink("f0Sfwa9VqT8")
  },
  {
    id: "ilya-muromets",
    title: "Ilya Muromets",
    alt: "Илья Муромец",
    type: "kino", format: "Film",
    year: 1956,
    age: "6+", lang: "Rus tilida", studio: "Mosfilm",
    genres: ["Ertak", "Sarguzasht", "Tarixiy"],
    desc: "Rus bilinalari asosida: o'ttiz yil yurolmay yotgan Ilya Muromets sehrli kuchga ega bo'ladi va ona yurtini bosqinchilardan himoya qiladi. Rejissyor: Aleksandr Ptushko.",
    added: "2026-12-09",
    youtube: ytLink("uopfqauEz64")
  },
  {
    id: "korolevstvo-krivyh-zerkal",
    title: "Qiyshiq ko'zgular qirolligi",
    alt: "Королевство кривых зеркал",
    type: "kino", format: "Film",
    year: 1963,
    age: "0+", lang: "Rus tilida", studio: "Gorkiy kinostudiyasi",
    genres: ["Ertak", "Fantastika", "Bolalar"],
    desc: "Erinchoq qizcha Olya ko'zgu orqali sehrli qirollikka tushib qoladi va o'z aksi — Yalo bilan birga bola Gurdni qutqarishga yordam beradi. Rejissyor: Aleksandr Rou.",
    added: "2026-12-09",
    youtube: ytLink("bWvdNYJfxHM")
  },
  {
    id: "marya-iskusnitsa",
    title: "Hunarmand Marya",
    alt: "Марья-искусница",
    type: "kino", format: "Film",
    year: 1959,
    age: "0+", lang: "Rus tilida", studio: "Gorkiy kinostudiyasi",
    genres: ["Ertak", "Oilaviy"],
    desc: "Suv shohi Vodokrut hunarmand Maryani o'z saltanatiga olib ketadi. Uning o'g'li Ivanushka va jasur askar Ivan uni qutqarish uchun suv osti saltanatiga yo'l oladi. Rejissyor: Aleksandr Rou.",
    added: "2026-12-09",
    youtube: ytLink("1VcshHNEHQE")
  },
  {
    id: "ogon-voda-mednye-truby",
    title: "Olov, suv va mis quvurlar",
    alt: "Огонь, вода и медные трубы",
    type: "kino", format: "Film",
    year: 1968,
    age: "0+", lang: "Rus tilida", studio: "Gorkiy kinostudiyasi",
    genres: ["Ertak", "Komediya"],
    desc: "Ko'mirchi Vasya sevgilisi Alyonushkani Kashchey asirligidan qutqarish uchun olov, suv va «mis quvurlar» — shon-shuhrat sinovidan o'tishi kerak. Rejissyor: Aleksandr Rou.",
    added: "2026-12-09",
    youtube: ytLink("XJeH1wkx80o")
  },
  {
    id: "varvara-krasa",
    title: "Go'zal Varvara, uzun soch",
    alt: "Варвара-краса, длинная коса",
    type: "kino", format: "Film",
    year: 1969,
    age: "0+", lang: "Rus tilida", studio: "Gorkiy kinostudiyasi",
    genres: ["Ertak", "Komediya"],
    desc: "Shoh Yeremey suv shohi Chudo-Yudoga qarzdor bo'lib qoladi va evaziga o'g'li Andreyni berishga majbur. Andrey esa Chudo-Yudoning go'zal qizi Varvarani sevib qoladi. Rejissyor: Aleksandr Rou.",
    added: "2026-12-09",
    youtube: ytLink("3dq0U8u47cU")
  },
  {
    id: "kot-v-sapogah-1958",
    title: "Etikli mushukning yangi sarguzashtlari",
    alt: "Новые похождения Кота в сапогах",
    type: "kino", format: "Film",
    year: 1958,
    age: "0+", lang: "Rus tilida", studio: "Gorkiy kinostudiyasi",
    genres: ["Ertak", "Komediya"],
    desc: "Etikli mushuk haqidagi mashhur ertak qahramonlarining yangi sarguzashtlari. Rejissyor: Aleksandr Rou.",
    added: "2026-12-09",
    youtube: ytLink("e5mv5MiL-rA")
  },
  {
    id: "finist",
    title: "Finist — Ravshan lochin",
    alt: "Финист — Ясный сокол",
    type: "kino", format: "Film",
    year: 1975,
    age: "0+", lang: "Rus tilida", studio: "Gorkiy kinostudiyasi",
    genres: ["Ertak", "Romantika"],
    desc: "Bahodir Finist sehr bilan qo'rqinchli maxluqqa aylantiriladi. Uni faqat mehribon qiz Alyonushkaning muhabbati qutqara oladi. Rejissyor: Gennadiy Vasilyev.",
    added: "2026-12-09",
    youtube: ytLink("FcHfLQj0-n8")
  },
  {
    id: "printsessa-na-goroshine",
    title: "No'xat ustidagi malika",
    alt: "Принцесса на горошине",
    type: "kino", format: "Film",
    year: 1976,
    age: "0+", lang: "Rus tilida", studio: "Gorkiy kinostudiyasi",
    genres: ["Ertak", "Romantika"],
    desc: "Andersen ertaklari asosida: shahzoda haqiqiy malikani izlab uzoq safarga chiqadi. Rejissyor: Boris Ritsarev.",
    added: "2026-12-09",
    youtube: ytLink("V1yhYqlWW7o")
  },
  {
    id: "posle-dozhdichka",
    title: "Payshanba yomg'iridan keyin",
    alt: "После дождичка в четверг",
    type: "kino", format: "Film",
    year: 1985,
    age: "0+", lang: "Rus tilida", studio: "Gorkiy kinostudiyasi",
    genres: ["Ertak", "Komediya"],
    desc: "Ayyor Kashchey taxtga yo'l ochish uchun go'dak shahzodani oddiy dehqon bolasiga almashtirib qo'yadi. Yillar o'tib haqiqat oshkor bo'ladi. Rejissyor: Mixail Yuzovskiy.",
    added: "2026-12-09",
    youtube: ytLink("4BmDYZNpQKI")
  },
  {
    id: "ofitsery",
    title: "Ofitserlar",
    alt: "Офицеры",
    type: "kino", format: "Film",
    year: 1971,
    age: "12+", lang: "Rus tilida", studio: "Gorkiy kinostudiyasi",
    genres: ["Drama", "Tarixiy"],
    desc: "Ikki do'st — Aleksey Trofimov va Ivan Varavva — butun umrini harbiy xizmatga bag'ishlaydi. Ofitserlik sha'ni, do'stlik va sadoqat haqida film. Rejissyor: Vladimir Rogovoy.",
    added: "2026-12-09",
    youtube: ytLink("DCstYEhOYPQ")
  },
  {
    id: "tri-plyus-dva",
    title: "Uch qo'shuv ikki",
    alt: "Три плюс два",
    type: "kino", format: "Film",
    year: 1963,
    age: "6+", lang: "Rus tilida", studio: "Gorkiy kinostudiyasi",
    genres: ["Komediya", "Romantika"],
    desc: "Qrim sohilida chodirda dam olayotgan uch do'stning tinchligini aynan shu joyga chodir tikmoqchi bo'lgan ikki go'zal qiz buzib yuboradi. Sergey Mixalkov pyesasi asosida. Rejissyor: Genrix Oganesyan.",
    added: "2026-12-09",
    youtube: ytLink("fH7gtgeckWk")
  },
  {
    id: "sobachye-serdtse",
    title: "It yuragi",
    alt: "Собачье сердце",
    type: "kino", format: "Film",
    year: 1988,
    age: "16+", lang: "Rus tilida", studio: "Lenfilm",
    genres: ["Drama", "Komediya", "Ilmiy-fantastika"],
    desc: "Mixail Bulgakov qissasi asosida: professor Preobrajenskiy daydi it Sharikka inson a'zolarini ko'chirib o'tkazadi va it qo'pol odam — Sharikovga aylanadi. Rejissyor: Vladimir Bortko.",
    added: "2026-12-09",
    episodes: eps([["1-qism", "FeGuBXYLbug"], ["2-qism", "MUG_awfOXmA"]])
  },
  {
    id: "starik-hottabych",
    title: "Hottabich chol",
    alt: "Старик Хоттабыч",
    type: "kino", format: "Film",
    year: 1956,
    age: "0+", lang: "Rus tilida", studio: "Lenfilm",
    genres: ["Ertak", "Komediya", "Bolalar"],
    desc: "Maktab o'quvchisi Volka daryodan topgan ko'zachadan ming yillik jin Hottabich chiqadi va xaloskorining har qanday istagini bajarishga tushadi — ko'pincha juda kulgili tarzda. Rejissyor: Gennadiy Kazanskiy.",
    added: "2026-12-09",
    youtube: ytLink("uvlL5kLeBRM")
  }
];
