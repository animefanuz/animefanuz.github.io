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
    note: "Rasmiy kanalda 1-qism va 1-mavsumning qisqa mazmuni bor",
    added: "2026-12-07",
    episodes: eps([
      ["1-qism", "L3LzPFMho18"],
      ["Maxsus son: 1-mavsum 20 daqiqada", "P3qvLK_vYqk"]
    ])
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

  {
    id: "in-spectre",
    title: "Yolg'on xulosalar",
    alt: "Ложные выводы",
    orig: "In/Spectre",
    type: "anime", format: "Serial",
    year: 2020, season: "qish", status: "finished", total: 12,
    age: "12+", lang: "Rus tilida", studio: "Brain's Base",
    genres: ["Mistika", "Romantika", "Komediya"],
    desc: "Bolaligida yokaylar Kotokoni o'zlarining donolik ma'budasi qilib tanlashgan — endi u ruhlar va odamlar o'rtasidagi muammolarni hal qiladi. O'lmas yigit Kuroga oshiq bo'lgan Kotoko u bilan birga g'aroyib sirlarni mantiq yordamida yechadi.",
    note: "Rasmiy kanal hozircha faqat 1-qismni joylagan",
    added: "2026-12-11",
    episodes: eps([["1-qism", "ctP7ZrUwd90"]])
  },

  {
    id: "slime-300",
    title: "300 yil shilimshiq ovlab, eng yuqori darajaga chiqdim",
    alt: "Я 300 лет убивала слизь и прокачалась на максимум",
    orig: "I've Been Killing Slimes for 300 Years and Maxed Out My Level",
    type: "anime", format: "Serial",
    year: 2021, season: "bahor", status: "finished", total: 12,
    age: "12+", lang: "Rus tilida", studio: "Revoroot",
    genres: ["Fantastika", "Isekai", "Komediya", "Kundalik hayot"],
    desc: "Ortiqcha ishlab halok bo'lgan Azusa boshqa dunyoda o'lmas sehrgar bo'lib qayta tug'iladi va tog'dagi uyda xotirjam yashay boshlaydi. 300 yil davomida har kuni shilimshiqlarni ovlab, u o'zi bilmagan holda dunyodagi eng kuchli sehrgarga aylanadi.",
    note: "Rasmiy kanal hozircha faqat 1-qismni joylagan",
    added: "2026-12-12",
    episodes: eps([["1-qism", "9Civo6FgpX8"]])
  },

  {
    id: "heroes-of-envell",
    title: "Envell qahramonlari",
    alt: "Герои Энвелла",
    orig: "Heroes of Envell",
    type: "anime", format: "Serial",
    year: 2017, status: "finished",
    age: "6+", lang: "Rus tilida",
    genres: ["Sarguzasht", "Fantastika", "Komediya", "Bolalar"],
    desc: "Uch o'smir do'st sirli kompyuter o'yinining dunyosi — Envellga tushib qoladi. Uyga qaytish uchun ular shu o'yinning qahramonlariga aylanib, maxluqlar bilan jang qilishlari va Envell sirlarini ochishlari kerak.",
    note: "Rossiyada chizilgan, anime uslubidagi serial",
    added: "2026-12-12",
    episodes: eps([["1-mavsum (to'plam)", "1Sg3wNm1x1k"], ["2-mavsum (to'plam)", "Di_4gTjhjlA"]])
  },

  /* ----- WAKANIM Rossiya rasmiy kanali (ruscha dublyaj) ----- */
  {
    id: "overlord-3",
    title: "Hukmdor III",
    alt: "Повелитель III",
    orig: "Overlord III",
    type: "anime", format: "Serial",
    year: 2018, season: "yoz", status: "finished", total: 13,
    age: "16+", lang: "Rus tilida", studio: "Madhouse",
    genres: ["Fantastika", "Isekai", "Jangari"],
    desc: "Mashhur onlayn o'yin yopilgan kechasi Momonga undan chiqolmay qoladi: u qudratli skelet-sehrgar qiyofasida haqiqatga aylangan o'yin dunyosida qoladi. Uchinchi mavsumda Ains Ul Goun o'zining Nazarik qal'asi uchun yangi yerlarni egallashga kirishadi.",
    note: "Rasmiy kanal hozircha faqat 1-qismni joylagan",
    added: "2026-12-11",
    episodes: eps([["1-qism", "rthBScwx7jI"]])
  },
  {
    id: "scarlet-nexus",
    title: "Skarlet Neksus",
    alt: "Скарлет Нексус",
    orig: "SCARLET NEXUS",
    type: "anime", format: "Serial",
    year: 2021, season: "yoz", status: "finished", total: 26,
    age: "16+", lang: "Rus tilida", studio: "Sunrise",
    genres: ["Ilmiy-fantastika", "Jangari", "Drama"],
    desc: "Kelajakdagi Yangi Ximuka shahriga osmondan «Boshqalar» deb ataluvchi dahshatli maxluqlar tushadi. Psixokinez qobiliyatiga ega yigit Yuito ularga qarshi kurashuvchi maxsus otryadga qo'shiladi va shaharning sirlarini ochadi.",
    note: "Rasmiy kanal hozircha faqat 1–2-qismlarni joylagan",
    added: "2026-12-11",
    episodes: eps([["1-qism", "70DNsrImjx4"], ["2-qism", "80Gl0sWE6oE"]])
  },
  {
    id: "date-a-live",
    title: "Hayot bilan uchrashuv",
    alt: "Рандеву с жизнью",
    orig: "Date A Live",
    type: "anime", format: "Serial",
    year: 2013, season: "bahor", status: "finished", total: 12,
    age: "16+", lang: "Rus tilida", studio: "AIC Plus+",
    genres: ["Romantika", "Komediya", "Ilmiy-fantastika", "Jangari"],
    desc: "Dunyoni «fazoviy yoriqlar» vayron qilmoqda — ularga boshqa olamdan kelgan sirli qizlar, Ruhlar sabab bo'ladi. Oddiy maktab o'quvchisi Shidoning ularni to'xtatish uchun bitta yo'li bor: Ruhni o'ziga oshiq qilish.",
    note: "Rasmiy kanalda 1 va 3-mavsumlarning 1-qismi bor",
    added: "2026-12-11",
    episodes: eps([["1-mavsum, 1-qism", "OP2vFaxZ8RQ"], ["3-mavsum, 1-qism", "LQoZjjWJr8U"]])
  },
  {
    id: "boogiepop",
    title: "Bugipop va boshqalar",
    alt: "Бугипоп и другие",
    orig: "Boogiepop and Others",
    type: "anime", format: "Serial",
    year: 2019, season: "qish", status: "finished", total: 18,
    age: "16+", lang: "Rus tilida", studio: "Madhouse",
    genres: ["Mistika", "Psixologik", "Maktab"],
    desc: "Shahar maktablarida o'quvchilar birin-ketin g'oyib bo'lmoqda. Mish-mishlarga ko'ra, buning ortida o'lim farishtasi — Bugipop turibdi. Sirli voqealar bir nechta o'quvchining nigohi orqali asta-sekin ochiladi.",
    note: "Rasmiy kanal hozircha faqat 1-qismni joylagan",
    added: "2026-12-11",
    episodes: eps([["1-qism", "g0sSowRKex0"]])
  },
  {
    id: "asuka-spec-ops",
    title: "Asuka: maxsus topshiriqlar sehrgari",
    alt: "Аска: Волшебница специального назначения",
    orig: "Magical Girl Spec-Ops Asuka",
    type: "anime", format: "Serial",
    year: 2019, season: "qish", status: "finished", total: 12,
    age: "18+", lang: "Rus tilida", studio: "LIDENFILMS",
    genres: ["Jangari", "Fantastika", "Drama"],
    desc: "Sehrgar qizlar yovuz kuchlar bilan urushda g'alaba qozonib, oddiy hayotga qaytishdi. Ammo Asuka uchun urush tugamagan: dunyoda yangi xavf paydo bo'lgach, u yana jangga chiqishga majbur bo'ladi. Shafqatsiz sahnalar bor.",
    note: "Rasmiy kanal hozircha faqat 1-qismni joylagan",
    added: "2026-12-11",
    episodes: eps([["1-qism", "qZHf2cry-WU"]])
  },
  {
    id: "kings-game",
    title: "Qirol o'yini",
    alt: "Королевская игра",
    orig: "King's Game: The Animation",
    type: "anime", format: "Serial",
    year: 2017, season: "kuz", status: "finished", total: 12,
    age: "18+", lang: "Rus tilida", studio: "Seven",
    genres: ["Dahshat", "Mistika", "Psixologik", "Maktab"],
    desc: "Bir kuni butun sinfga sirli «Qirol»dan xabar keladi: uning buyrug'ini bajarmagan o'quvchi jazolanadi. Bir paytlar bu o'limli o'yindan omon qolgan Nobuaki yangi sinfdoshlarini qutqarishga urinadi.",
    note: "Rasmiy kanal hozircha faqat 1-qismni joylagan",
    added: "2026-12-11",
    episodes: eps([["1-qism", "ACqs752Q5KU"]])
  },
  {
    id: "hakumei-mikochi",
    title: "Xakumey va Mikochi",
    alt: "Хакумэй и Микоти",
    orig: "Hakumei and Mikochi",
    type: "anime", format: "Serial",
    year: 2018, season: "qish", status: "finished", total: 12,
    age: "6+", lang: "Rus tilida", studio: "Lerche",
    genres: ["Kundalik hayot", "Fantastika", "Komediya"],
    desc: "Kaftdek keladigan ikki qizcha — sho'x Xakumey va mehribon Mikochi o'rmondagi daraxt kovagida yashaydi. Kichkina odamchalar, gapiradigan hayvonlar va har kungi iliq sarguzashtlar haqidagi osoyishta anime.",
    note: "Rasmiy kanal hozircha faqat 1-qismni joylagan",
    added: "2026-12-11",
    episodes: eps([["1-qism", "Tfl1ra-9fus"]])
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
