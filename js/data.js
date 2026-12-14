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
    sub       true — yaponcha ovoz + ruscha subtitr; saytda alohida "Subtitrli" bo'limida chiqadi
    ruAudio   true — videoda RASMIY ruscha ovoz yo'lagi bor (Crunchyroll'ning ko'p ovozli videolari).
              YouTube uni o'zi yoqmaydi. Pleyer odatda YouTube tugmalarisiz; video ostidagi «⚙ Ovozni tanlash» bosilganda
              vaqtincha YouTube tugmalari chiqadi: ⚙ → Звуковая дорожка → Русский, keyin «Tayyor» (2026-12-14).

  Ruscha tavsifni js/data-ru.js fayliga yozing (kalit — shu yerdagi "id").
  Ruscha nom "alt" maydonidan olinadi.

  DIQQAT: faqat RASMIY kanallardagi videolarni qo'ying.
  ANIME: asosiy bo'limda faqat rus yoki o'zbek tilida ovozli.
  Yaponcha ovozli + ruscha subtitrli anime faqat ALOHIDA bo'limda (#/subtitr) turadi:
  ularga  sub: true  va  lang: "Yaponcha, rus subtitrli"  yoziladi (2026-12-08 dan).
  Subtitr videoning o'ziga yozilgan bo'lishi kerak (rasmiy Crunchyroll Россия kanalidagidek).
  INGLIZCHA ovozli videolar umuman qo'yilmaydi (anime, multfilm, kino — hammasi).
  Bir nechta ovozli (multi-audio) videolar ham qo'yilmaydi: saytdagi pleyer ularda asl
  (inglizcha) ovozni yoqadi. Masalan, Pokémon TV kanali shu sababli olib tashlangan.

  SAYT ANIME SAYTI: videolarning kamida 80% i anime bo'lishi kerak.
  Multfilm va kinolar faqat 1–2 ta eng mashhuri qoldirilgan (2026-12-07 da qolganlari o'chirildi;
  kerak bo'lsa ular git tarixida bor). Yangi multfilm/kino qo'shsangiz, anime ulushi 80% dan tushmasin.
*/
const ytLink = (id) => "https://www.youtube.com/watch?v=" + id;
// Qisqa yozuv: eps([["1-qism", "VIDEO_ID"], ["2-qism", "VIDEO_ID"]])
const eps = (list) => list.map(([title, id]) => ({ title, youtube: ytLink(id) }));
// Bitta uzun rasmiy videoni alohida qismlarga bo'lish: clips("VIDEO_ID", [["1-qism", boshlanish_soniya, tugash_soniya], ...])
const clips = (id, list) => list.map(([title, from, to]) => ({ title, youtube: ytLink(id), from, to }));

/*
  OPENINGLAR — "Openingni o'tkazib yuborish" tugmasi uchun (video ostida chiqadi).
  Kalit: YouTube video ID ("…@boshlanish_soniyasi" — uzun videodan kesilgan qism uchun).
  Qiymat: [opening boshlanishi, opening tugashi] — videoning o'z soniyalarida.
  Vaqtlar AniSkip ochiq bazasidan olingan va video kadrlari bilan tekshirilgan.
  Tekshiruvdan o'tmagan videolar (opening o'rnida voqea yoki titr bo'lsa) bu yerga yozilmagan —
  noto'g'ri vaqt bilan tomoshabin voqeaning bir qismini o'tkazib yuborishi mumkin.
*/
window.OPENINGS = {
  "DEqkukrLRYQ": [54.7, 145.1],   // Sehrli jang
  "OxHtMUentQ0": [112.4, 201.4],  // KonoSuba
  "A37V3dNXGG4": [515.4, 594.6],  // Yovuz qiz bo'lib qayta tug'ildim
  "9Civo6FgpX8": [1329.8, 1420],  // 300 yil shilimshiq (opening qism oxirida)
  "S1844jEFWz0": [1314.3, 1405.3],// Nagatoro (opening qism oxirida)
  "rthBScwx7jI": [158.2, 248.2],  // Overlord III
  "b-8miQP75So": [87, 177.5],     // Fena
  "_XhWjt8y2v4": [161, 251],      // Maktab xudosi
  "CJIDae-DkUU": [67.9, 158.1],   // Besh kelin
  "ZVV-dR_RpYw": [5.6, 95.6],     // Sehrgarning kelini
  "IgjJTIyeh6w": [133, 221.8],    // Ajdaho-xizmatkor
  "AZNJLYnq73Y": [52, 140],       // Dzyundzi Ito
  "tS09AmLPyoE": [69.9, 159.9],   // Mumiya
  "8RlHm9IpB3M": [134.7, 224.7],  // Koinotdan ham uzoqroq joy
  "j3ll2swH_cE": [63.3, 155.2],   // Shinam lager
  "9VH4rjTuLz4": [0, 90.2],       // Buyuk Jaxi
  "xzi6xEdyz0s": [0, 90.1]        // G'alati taksi
};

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
    note: "Rasmiy kanalda 1-mavsumning 6–10-qismlari bor",
    added: "2026-12-10",
    // Rasmiy kanaldagi 5,5 soatlik jonli efir yozuvida 6–10-qismlar bir necha marta takrorlanadi.
    // Har bir qismning bitta to'liq nusxasi olingan: from/to — videoning shu soniyasidan shu soniyasigacha.
    episodes: clips("iXc5zP6Fz24", [
      ["6-qism. Tayyor bo'l! Tezkor saboq!", 9915, 11215],
      ["7-qism. Chaqmoq uchirish! Aqlbovar qilmas tezlik!", 895, 2185],
      ["8-qism. Kuchli raqib! Giper Xorusud!", 6125, 7385],
      ["9-qism. Yo'limizda Vayvron!", 7385, 8665],
      ["10-qism. O'zingni qo'lga ol! Valtriyekka ishon!", 8665, 9915]
    ])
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

  /* ============ RUSCHA SUBTITRLI ANIME (yaponcha ovoz) — saytda ALOHIDA bo'lim: #/subtitr ============
     Egasining qarori (2026-12-08): yaponcha ovozli, ruscha subtitrli anime ham qo'yiladi, lekin faqat
     alohida bo'limda. Bunday videolarda albatta  sub: true  bo'lsin — shunda ular asosiy anime ro'yxati,
     bosh sahifadagi katta banner va testga aralashmaydi.
     Manba: rasmiy Crunchyroll Россия kanali, subtitrlar videoning o'ziga yozilgan. */
  {
    id: "salaryman-club", sub: true,
    title: "Oq yoqalilar klubi",
    alt: "Клуб белых воротничков",
    orig: "Salaryman's Club",
    type: "anime", format: "Serial",
    year: 2022, season: "qish", status: "finished", total: 12,
    age: "12+", lang: "Yaponcha, rus subtitrli", studio: "LIDENFILMS",
    genres: ["Sport", "Drama"],
    desc: "Bir paytlar badmintonda iqtidorli o'yinchi bo'lgan Mikoto Shiratori jamoasi tarqatib yuborilgach, «Sunrise Foods» kompaniyasiga ishga kiradi. Endi u kunduzi ofisda ishlaydi, kechqurun esa kompaniya jamoasida o'ynaydi va juftlikdagi yangi sherigi Ryu Miyazaki bilan til topishishi kerak.",
    note: "Yaponcha ovoz, ruscha subtitr. Rasmiy kanalda bepul faqat 1-qism",
    added: "2026-12-12",
    episodes: eps([["1-qism", "HQTTo-_JTtI"]])
  },
  {
    id: "kuroitsu", sub: true,
    title: "Maxluqlar bo'limidan Kuroitsu xonim",
    alt: "Госпожа Куроицу из отдела разработки чудовищ",
    orig: "Miss Kuroitsu from the Monster Development Department",
    type: "anime", format: "Serial",
    year: 2022, season: "qish", status: "finished", total: 12,
    age: "12+", lang: "Yaponcha, rus subtitrli", studio: "Quad",
    genres: ["Komediya", "Ilmiy-fantastika"],
    desc: "Kuroitsu «Agastiya» nomli yovuz tashkilotning maxluqlar ishlab chiqish bo'limida ishlaydi. Uning vazifasi — qahramonni yenga oladigan yangi maxluq yaratish. Lekin bunga byudjet, rahbariyatning injiqliklari va ofis tashvishlari xalal beradi. Yovuzlar ofisi haqidagi kulgili anime.",
    note: "Yaponcha ovoz, ruscha subtitr. Rasmiy kanalda bepul faqat 1-qism",
    added: "2026-12-12",
    episodes: eps([["1-qism", "E_P2KyYyDh0"]])
  },
  {
    id: "to-your-eternity", sub: true,
    title: "Sen uchun, o'lmas",
    alt: "Для тебя, Бессмертный",
    orig: "To Your Eternity (Fumetsu no Anata e)",
    type: "anime", format: "Serial",
    year: 2021, season: "bahor", status: "finished", total: 20,
    age: "12+", lang: "Yaponcha, rus subtitrli", studio: "Brain's Base",
    genres: ["Drama", "Fantastika", "Sarguzasht"],
    desc: "Yerga yuborilgan sirli shar duch kelgan narsaning qiyofasiga kira oladi: avval toshga, keyin bo'riga, so'ng yolg'iz bolaga aylanadi. O'lmas mavjudot odamlar orasida sayohat qilib, do'stlik, yo'qotish va inson bo'lish nimaligini o'rganadi.",
    note: "Yaponcha ovoz, ruscha subtitr. Rasmiy kanalda bepul faqat 1-qism",
    added: "2026-12-12",
    episodes: eps([["1-qism", "bCVWl3QwKLk"]])
  },
  {
    id: "tales-of-luminaria", sub: true,
    title: "Luminariya ertaklari: Taqdir chorrahasi",
    alt: "Сказания Люминарии: Роковой перекрёсток",
    orig: "Tales of Luminaria: The Fateful Crossroad",
    type: "anime", format: "Serial",
    year: 2022, season: "qish", status: "finished", total: 2,
    age: "12+", lang: "Yaponcha, rus subtitrli", studio: "Kamikaze Douga",
    genres: ["Fantastika", "Jangari", "Drama"],
    desc: "Gildllan imperiyasi bilan Federatsiya o'rtasida urush ketmoqda. Bolalikdan do'st bo'lgan Leo va Rafael imperiya harbiy akademiyasida o'qiydi. Urush ikki do'stni hayotiy tanlov oldida qoldiradi. «Tales of» o'yinlari olamidagi qisqa anime.",
    note: "Yaponcha ovoz, ruscha subtitr. Rasmiy kanalda bepul faqat 1-qism",
    added: "2026-12-12",
    episodes: eps([["1-qism", "P8eAwCCTQJQ"]])
  },
  {
    id: "muv-luv-alternative", sub: true,
    title: "Muv-Luv Alternativ",
    alt: "Мав Лав Альтернатива",
    orig: "Muv-Luv Alternative",
    type: "anime", format: "Serial",
    year: 2021, season: "kuz", status: "finished", total: 24,
    age: "16+", lang: "Yaponcha, rus subtitrli", studio: "Yumeta Company, Graphinica",
    genres: ["Mexa", "Ilmiy-fantastika", "Jangari", "Drama"],
    desc: "Insoniyat o'nlab yillardan beri BETA deb ataluvchi o'zga sayyoraliklar bilan jang qilmoqda. Takeru Shirogane shu dahshatli dunyoda uyg'onadi va bo'lajak fojialarni o'zgartirish uchun TSF jangovar robotlari uchuvchisi bo'lishga qaror qiladi.",
    note: "Yaponcha ovoz, ruscha subtitr. Rasmiy kanalda bepul faqat 1-qism",
    added: "2026-12-12",
    episodes: eps([["1-qism", "1E6sPOUEbYI"]])
  },
  {
    id: "takt-op-destiny", sub: true,
    title: "Takt. Opus: Taqdir",
    alt: "Такт. Опус Дестини",
    orig: "Takt Op. Destiny",
    type: "anime", format: "Serial",
    year: 2021, season: "kuz", status: "finished", total: 12,
    age: "12+", lang: "Yaponcha, rus subtitrli", studio: "MAPPA, Madhouse",
    genres: ["Jangari", "Musiqiy", "Fantastika"],
    desc: "Yerga meteorit tushgach, musiqaga intiluvchi D2 maxluqlari paydo bo'ldi va odamlar musiqa chalishdan qo'rqadigan bo'ldi. Musiqasiz yashay olmaydigan dirijyor Takt va klassik asarning jonli timsoli — «myuzikart» qiz Destiny D2 larga qarshi kurashib, Nyu-Yorkka yo'l oladi.",
    note: "Yaponcha ovoz, ruscha subtitr. Rasmiy kanalda bepul faqat 1-qism",
    added: "2026-12-12",
    episodes: eps([["1-qism", "o6cTQsCFrJ8"]])
  },
  {
    id: "aquatope", sub: true,
    title: "Oq qumdagi Akvatop",
    alt: "Акватоп на белом песке",
    orig: "The Aquatope on White Sand",
    type: "anime", format: "Serial",
    year: 2021, season: "yoz", status: "finished", total: 24,
    age: "6+", lang: "Yaponcha, rus subtitrli", studio: "P.A. Works",
    genres: ["Drama", "Kundalik hayot"],
    desc: "Ishi yurishmagan sobiq aydol Fuka Miyazava hamma narsani tashlab Okinavaga ketadi. U yerda yopilish arafasidagi kichkina «Gama-Gama» akvariumini qutqarishga urinayotgan qiz Kukuru bilan tanishadi. Ikki qiz orzulari uchun birga kurashadi.",
    note: "Yaponcha ovoz, ruscha subtitr. Rasmiy kanalda bepul faqat 1-qism",
    added: "2026-12-12",
    episodes: eps([["1-qism", "8EZoi3AqVqg"]])
  },
  {
    id: "battle-game-5-seconds", sub: true,
    title: "5 soniyadan keyin jang",
    alt: "Битва через 5 секунд",
    orig: "Battle Game in 5 Seconds (Deatte 5-byou de Battle)",
    type: "anime", format: "Serial",
    year: 2021, season: "yoz", status: "finished", total: 12,
    age: "16+", lang: "Yaponcha, rus subtitrli", studio: "SynergySP, Vega Entertainment",
    genres: ["Jangari", "Psixologik", "Fantastika"],
    desc: "O'yinlarni yaxshi ko'radigan o'quvchi Akira bir kuni notanish joyda uyg'onadi va o'zini maxsus qobiliyatli odamlar o'rtasidagi xavfli «dastur» ishtirokchisi ekanini bilib oladi. Uning qobiliyati g'alati: raqibi unda qanday kuch bor deb o'ylasa, o'sha kuchga ega bo'ladi. Endi g'alabani aql va hiyla hal qiladi.",
    note: "Yaponcha ovoz, ruscha subtitr. Rasmiy kanalda bepul faqat 1-qism",
    added: "2026-12-12",
    episodes: eps([["1-qism", "mFoQbL9-i4o"]])
  },
  {
    id: "drug-store-another-world", sub: true,
    title: "Boshqa dunyodagi dorixona",
    alt: "Размеренная жизнь фармацевта-читера: открыть аптеку в другом мире",
    orig: "Drug Store in Another World: The Slow Life of a Cheat Pharmacist",
    type: "anime", format: "Serial",
    year: 2021, season: "yoz", status: "finished", total: 12,
    age: "12+", lang: "Yaponcha, rus subtitrli", studio: "EMT Squared",
    genres: ["Isekai", "Komediya", "Kundalik hayot"],
    desc: "Ishdan charchagan ofis xodimi Reyji boshqa dunyoga tushib qoladi va istalgan dorini yasay olish qobiliyatiga ega bo'ladi. U kichik qishloqda dorixona ochib, bo'ri-qiz Noela bilan osoyishta hayot kechira boshlaydi — lekin sehrli dorilari tufayli yangi mijozlar va kulgili voqealar tugamaydi.",
    note: "Yaponcha ovoz, ruscha subtitr. Rasmiy kanalda bepul faqat 1-qism",
    added: "2026-12-12",
    episodes: eps([["1-qism", "3HrDTrg25YA"]])
  },
  {
    id: "fena-pirate-princess", sub: true,
    title: "Fena: Qaroqchilar malikasi",
    alt: "Фена: Принцесса пиратов",
    orig: "Fena: Pirate Princess (Kaizoku Oujo)",
    type: "anime", format: "Serial",
    year: 2021, season: "yoz", status: "finished", total: 12,
    age: "12+", lang: "Yaponcha, rus subtitrli", studio: "Production I.G",
    genres: ["Sarguzasht", "Jangari", "Tarixiy"],
    desc: "XVIII asr. Yetim qiz Fena Xoutman Shangri-La orolida o'sgan va doim dengizga qochib ketishni orzu qilgan. Bir kuni u samuray yigit Yukimaru va uning jamoasi bilan uchrashib qoladi va otasidan qolgan «Eden» siri ortidan katta dengiz sarguzashtiga chiqadi.",
    note: "Yaponcha ovoz, ruscha subtitr. Rasmiy kanalda bepul faqat 1-qism",
    added: "2026-12-12",
    episodes: eps([["1-qism", "b-8miQP75So"]])
  },
  {
    id: "seirei-gensouki", sub: true,
    title: "Ruhlar yilnomasi",
    alt: "Духовные хроники",
    orig: "Seirei Gensouki: Spirit Chronicles",
    type: "anime", format: "Serial",
    year: 2021, season: "yoz", status: "finished", total: 12,
    age: "12+", lang: "Yaponcha, rus subtitrli", studio: "TMS Entertainment",
    genres: ["Isekai", "Fantastika", "Sarguzasht"],
    desc: "Avtohalokatda halok bo'lgan yaponiyalik talaba Xaruto boshqa dunyoda — Beltrum qirolligining kambag'al mahallasida yashovchi yetim bola Rio tanasida o'tgan hayotini eslaydi. Ikki hayot xotirasi bilan yashagan Rio onasining qotilidan qasos olishga va o'z yo'lini topishga intiladi.",
    note: "Yaponcha ovoz, ruscha subtitr. Rasmiy kanalda bepul faqat 1-qism",
    added: "2026-12-12",
    episodes: eps([["1-qism", "f8qKVRGEtcs"]])
  },
  {
    id: "great-jahy", sub: true,
    title: "Buyuk Jaxi taslim bo'lmaydi!",
    alt: "Великая Джахи не сдаётся!",
    orig: "The Great Jahy Will Not Be Defeated!",
    type: "anime", format: "Serial",
    year: 2021, season: "yoz", status: "finished", total: 20,
    age: "12+", lang: "Yaponcha, rus subtitrli", studio: "Silver Link",
    genres: ["Komediya", "Fantastika", "Kundalik hayot"],
    desc: "Qorong'u dunyoning ikkinchi shaxsi bo'lgan qudratli Jaxi sehrgar qiz uning dunyosini vayron qilgach, odamlar dunyosiga tushib qoladi — yana kichkina qizchaga aylanib. Endi u arzon kvartirada yashab, kichik oshxonada ishlaydi, lekin qorong'u dunyoni qayta tiklash orzusidan voz kechmaydi.",
    note: "Yaponcha ovoz, ruscha subtitr. Rasmiy kanalda bepul faqat 1-qism",
    added: "2026-12-12",
    episodes: eps([["1-qism", "9VH4rjTuLz4"]])
  },
  {
    id: "dragon-quest-dai", sub: true,
    title: "Dragon Quest: Dayning sarguzashtlari",
    alt: "Драгон Квест: Приключение Дая",
    orig: "Dragon Quest: The Adventure of Dai",
    type: "anime", format: "Serial",
    year: 2020, season: "kuz", status: "finished", total: 100,
    age: "6+", lang: "Yaponcha, rus subtitrli", studio: "Toei Animation",
    genres: ["Sarguzasht", "Fantastika", "Jangari"],
    desc: "Maxluqlar orasida, Dermlin orolida katta bo'lgan bola Day haqiqiy qahramon bo'lishni orzu qiladi. Qorong'ulik lordi Xadlar qayta tirilib, maxluqlar yovuzlikka berilganda, Day dunyoni qutqarish uchun katta sarguzashtga otlanadi.",
    note: "Yaponcha ovoz, ruscha subtitr. Rasmiy kanalda bepul faqat 1-qism",
    added: "2026-12-12",
    episodes: eps([["1-qism", "JSU4FGSHu4U"]])
  },
  {
    id: "odd-taxi", sub: true,
    title: "G'alati taksi",
    alt: "Необычное такси",
    orig: "Odd Taxi",
    type: "anime", format: "Serial",
    year: 2021, season: "bahor", status: "finished", total: 13,
    age: "16+", lang: "Yaponcha, rus subtitrli", studio: "OLM, P.I.C.S.",
    genres: ["Detektiv", "Drama", "Psixologik"],
    desc: "Tokioda taksi haydovchisi bo'lib ishlovchi 41 yoshli morj Odokava kam gapiradi va hammaga shubha bilan qaraydi. Uning mashinasiga o'tirgan turli yo'lovchilarning gaplari asta-sekin bitta sirga — o'quvchi qizning izsiz yo'qolishiga bog'lanib ketadi. Hayvon qiyofasidagi qahramonlar haqida jiddiy detektiv.",
    note: "Yaponcha ovoz, ruscha subtitr. Rasmiy kanalda bepul faqat 1-qism",
    added: "2026-12-12",
    episodes: eps([["1-qism", "xzi6xEdyz0s"]])
  },
  {
    id: "kinos-journey", sub: true,
    title: "Kinoning sayohati: Go'zal dunyo",
    alt: "Путешествие Кино: прекрасный мир",
    orig: "Kino's Journey: The Beautiful World",
    type: "anime", format: "Serial",
    year: 2017, season: "kuz", status: "finished", total: 12,
    age: "12+", lang: "Yaponcha, rus subtitrli", studio: "Lerche",
    genres: ["Sarguzasht", "Psixologik", "Fantastika"],
    desc: "Yosh sayyoh Kino gapiradigan mototsikli Germes bilan dunyo bo'ylab kezadi. Har bir mamlakatda u faqat uch kun qoladi va g'alati urf-odatlar, qonunlar va odamlarga duch keladi. Har bir qism — odamlar haqida o'ylashga undovchi alohida hikoya.",
    note: "Yaponcha ovoz, ruscha subtitr. Rasmiy kanalda bepul faqat 1-qism",
    added: "2026-12-12",
    episodes: eps([["1-qism", "bh_h-OZUq9A"]])
  },
  {
    id: "re-zero", sub: true,
    title: "Re:Zero: Boshqa dunyoda noldan hayot",
    alt: "Re:ZERO. Жизнь с нуля в другом мире",
    orig: "Re:Zero − Starting Life in Another World",
    type: "anime", format: "Serial",
    year: 2016, season: "bahor", status: "finished", total: 25,
    age: "16+", lang: "Yaponcha, rus subtitrli", studio: "White Fox",
    genres: ["Isekai", "Fantastika", "Drama", "Psixologik"],
    desc: "Oddiy yigit Subaru Natsuki bir lahzada boshqa dunyoga tushib qoladi va yarim elf qiz Emiliya bilan tanishadi. Tez orada u qo'rqinchli qobiliyatini bilib oladi: o'lsa, vaqt ortga qaytadi va hammasi qaytadan boshlanadi. Do'stlarini qutqarish uchun Subaru qayta-qayta o'limni boshdan kechirishi kerak.",
    note: "Yaponcha ovoz, ruscha subtitr. Rasmiy kanalda bepul faqat 1-qism (rejissyor versiyasi)",
    added: "2026-12-12",
    episodes: eps([["1-qism (rejissyor versiyasi)", "LQdVJUqF9ho"]])
  },
  {
    id: "god-of-high-school", sub: true,
    title: "Maktab xudosi",
    alt: "Бог старшей школы",
    orig: "The God of High School",
    type: "anime", format: "Serial",
    year: 2020, season: "yoz", status: "finished", total: 13,
    age: "16+", lang: "Yaponcha, rus subtitrli", studio: "MAPPA",
    genres: ["Jangari", "Fantastika", "Sport"],
    desc: "Butun Koreya o'quvchilari qatnashadigan «The God of High School» jang san'atlari turniri boshlanadi: g'olib istalgan istagini bajartira oladi. Taekvondo ustasi, quvnoq Jin Mori yangi do'stlari bilan turnirga kiradi, lekin musobaqa ortida g'ayritabiiy kuchlar va qadimiy sirlar yashiringan.",
    note: "Yaponcha ovoz, ruscha subtitr. Rasmiy kanalda bepul faqat 1-qism",
    added: "2026-12-12",
    episodes: eps([["1-qism", "_XhWjt8y2v4"]])
  },
  {
    id: "quintessential-quintuplets", sub: true,
    title: "Besh kelin",
    alt: "Пять невест",
    orig: "The Quintessential Quintuplets (Go-Toubun no Hanayome)",
    type: "anime", format: "Serial",
    year: 2019, season: "qish", status: "finished", total: 12,
    age: "12+", lang: "Yaponcha, rus subtitrli", studio: "Tezuka Productions",
    genres: ["Romantika", "Komediya", "Maktab"],
    desc: "Kambag'al, lekin a'lochi o'quvchi Futaro Uesugi yaxshi maoshli repetitorlik ishiga rozi bo'ladi. Ma'lum bo'lishicha, u bir xil yuzli, o'qishni yomon ko'radigan besh egizak opa-singilga dars berishi kerak. Kelajakda ulardan biri uning kelini bo'ladi — ammo qaysi biri?",
    note: "Yaponcha ovoz, ruscha subtitr. Rasmiy kanalda bepul faqat 1-qism",
    added: "2026-12-12",
    episodes: eps([["1-qism", "CJIDae-DkUU"]])
  },
  {
    id: "ancient-magus-bride", sub: true,
    title: "Sehrgarning kelini",
    alt: "Невеста чародея",
    orig: "The Ancient Magus' Bride (Mahoutsukai no Yome)",
    type: "anime", format: "Serial",
    year: 2017, season: "kuz", status: "finished", total: 24,
    age: "16+", lang: "Yaponcha, rus subtitrli", studio: "Wit Studio",
    genres: ["Fantastika", "Drama", "Romantika", "Mistika"],
    desc: "Hayotdan umidini uzgan 15 yoshli Chise Xatori o'zini kim oshdi savdosiga qo'yadi. Uni bosh suyagi qiyofasidagi sirli sehrgar Elias Eynsvort sotib oladi va shogirdi, keyinchalik esa kelini qilishini aytadi. Sehr, perilar va yangi uy bilan tanishgan Chise yashash ma'nosini qayta topadi.",
    note: "Yaponcha ovoz, ruscha subtitr. Rasmiy kanalda bepul faqat 1-qism",
    added: "2026-12-12",
    episodes: eps([["1-qism", "ZVV-dR_RpYw"]])
  },
  {
    id: "mob-psycho-100", sub: true,
    title: "Mob Psixo 100",
    alt: "Моб Психо 100",
    orig: "Mob Psycho 100",
    type: "anime", format: "Serial",
    year: 2016, season: "yoz", status: "finished", total: 12,
    age: "16+", lang: "Yaponcha, rus subtitrli", studio: "Bones",
    genres: ["Jangari", "Komediya", "Fantastika", "Maktab"],
    desc: "Tashqaridan oddiy o'smir Shigeo Kageyama — laqabi Mob — aslida juda kuchli ekstrasens. U his-tuyg'ularini jilovlashga harakat qiladi, chunki ular 100 foizga yetsa, nimadir portlab ketadi. Mob ayyor «ekstrasens» Reygenning idorasida arvohlarni haydab, o'z yo'lini izlaydi.",
    note: "Yaponcha ovoz, ruscha subtitr. Rasmiy kanalda bepul faqat 1-qism",
    added: "2026-12-12",
    episodes: eps([["1-qism", "ElVTTZjehbI"]])
  },
  {
    id: "dragon-maid", sub: true, ruAudio: true,
    title: "Kobayashi xonimning ajdaho-xizmatkori",
    alt: "Дракониха-горничная госпожи Кобаяси",
    orig: "Miss Kobayashi's Dragon Maid",
    type: "anime", format: "Serial",
    year: 2017, season: "qish", status: "finished", total: 13,
    age: "12+", lang: "Yaponcha, rus subtitrli", studio: "Kyoto Animation",
    genres: ["Komediya", "Fantastika", "Kundalik hayot"],
    desc: "Dasturchi Kobayashi bir kecha tog'da yaralangan ajdahoni qutqaradi. Ertasi kuni uning eshigi oldida qiz qiyofasidagi ajdaho Toru paydo bo'ladi va minnatdorchilik uchun unga xizmatkor bo'lishni so'raydi. Odamlar va ajdaholar birga yashaydigan iliq va kulgili hikoya.",
    note: "Yaponcha ovoz, ruscha subtitr. Rasmiy ruscha ovozli variant ham bor: «1-qism (rasmiy ruscha ovoz)», ovoz «⚙ Ovozni tanlash» tugmasi bilan yoqiladi. Rasmiy kanalda bepul faqat 1-qism",
    added: "2026-12-12",
    episodes: [{ title: "1-qism", youtube: ytLink("IgjJTIyeh6w"), ruAudio: false }, { title: "1-qism (rasmiy ruscha ovoz)", youtube: ytLink("o_kSDQGYPmM") }]
  },
  {
    id: "reride-derrida", sub: true,
    title: "RErideD: Vaqtni yenggan Derrida",
    alt: "RErideD: Деррида, покоривший время",
    orig: "RErideD: Derrida, who leaps through time",
    type: "anime", format: "Serial",
    year: 2018, season: "kuz", status: "finished", total: 12,
    age: "16+", lang: "Yaponcha, rus subtitrli", studio: "Geek Toys",
    genres: ["Ilmiy-fantastika", "Jangari", "Drama"],
    desc: "2029-yil. Muhandis Derrida o'z kompaniyasi robotlarida xavfli nosozlik borligini bilib qoladi va tasodifan o'n yil sovuq uyquda qolib ketadi. Uyg'onganida robotlar odamlarga hujum qiladigan dunyoni ko'radi va yuz bergan fojiani to'xtatish yo'lini qidiradi.",
    note: "Yaponcha ovoz, ruscha subtitr. Rasmiy kanalda bepul faqat 1-qism",
    added: "2026-12-12",
    episodes: eps([["1-qism", "cxwpmM2fn14"]])
  },
  {
    id: "holmes-of-kyoto", sub: true,
    title: "Kiotolik Xolms",
    alt: "Холмс из Киото",
    orig: "Holmes of Kyoto",
    type: "anime", format: "Serial",
    year: 2018, season: "yoz", status: "finished", total: 12,
    age: "12+", lang: "Yaponcha, rus subtitrli", studio: "Seven Arcs",
    genres: ["Detektiv", "Kundalik hayot"],
    desc: "O'quvchi qiz Aoy Kiotodagi «Kura» antikvariat do'koniga oilaviy merosini sotgani keladi. U yerda do'kon egasining nabirasi Kiyotaka bilan tanishadi — zukkoligi uchun uni «Xolms» deb atashadi. Aoy do'konda ishlay boshlaydi va ikkalasi qadimiy buyumlar bilan bog'liq sirlarni ochadi.",
    note: "Yaponcha ovoz, ruscha subtitr. Rasmiy kanalda bepul faqat 1-qism",
    added: "2026-12-12",
    episodes: eps([["1-qism", "5k2lK_psW3Q"]])
  },
  {
    id: "island", sub: true,
    title: "Orol",
    alt: "Остров",
    orig: "Island",
    type: "anime", format: "Serial",
    year: 2018, season: "yoz", status: "finished", total: 12,
    age: "16+", lang: "Yaponcha, rus subtitrli", studio: "feel.",
    genres: ["Ilmiy-fantastika", "Romantika", "Mistika", "Drama"],
    desc: "Urashima oroli tashqi dunyodan uzilib qolgan. Bir kuni qirg'oqdan xotirasini yo'qotgan yigit topiladi: u faqat ismi Setsuna ekanini va kelajakdan kelganini eslaydi. Orolning uch nufuzli oilasidan bo'lgan qizlar bilan tanishgan Setsuna orolning sirini ochishga kirishadi.",
    note: "Yaponcha ovoz, ruscha subtitr. Rasmiy kanalda bepul faqat 1-qism",
    added: "2026-12-12",
    episodes: eps([["1-qism", "B9yfTUE_sQs"]])
  },
  {
    id: "magical-girl-ore", sub: true,
    title: "Mushakdor sehrgar qiz",
    alt: "Как я стала мальчиком-волшебницей",
    orig: "Magical Girl Ore (Mahou Shoujo Ore)",
    type: "anime", format: "Serial",
    year: 2018, season: "bahor", status: "finished", total: 12,
    age: "12+", lang: "Yaponcha, rus subtitrli", studio: "Pierrot Plus",
    genres: ["Komediya", "Fantastika", "Romantika"],
    desc: "Aydol bo'lishni orzu qilgan Saki Uno sehrgar qizga aylanib, shaharni maxluqlardan himoya qilishi kerakligini bilib qoladi. Muammo shundaki, u har safar sehrgar qizga aylanganda... mushakdor yigitga aylanib qoladi. Sehrgar qizlar haqidagi animelar ustidan kulgili parodiya.",
    note: "Yaponcha ovoz, ruscha subtitr. Rasmiy kanalda bepul faqat 1-qism",
    added: "2026-12-12",
    episodes: eps([["1-qism", "oIl0jHgwWC8"]])
  },
  {
    id: "junji-ito-collection", sub: true,
    title: "Dzyundzi Ito to'plami",
    alt: "Коллекция Дзюндзи Ито",
    orig: "Junji Ito Collection",
    type: "anime", format: "Serial",
    year: 2018, season: "qish", status: "finished", total: 12,
    age: "16+", lang: "Yaponcha, rus subtitrli", studio: "Studio Deen",
    genres: ["Dahshat", "Mistika", "Psixologik"],
    desc: "Mashhur yapon dahshat mangakasi Dzyundzi Ito hikoyalari asosidagi to'plam. Har bir qismda bir-biriga bog'liq bo'lmagan qisqa, g'alati va qo'rqinchli hikoyalar: la'natlar, sirli kasalliklar va odamlarni aqldan ozdiruvchi voqealar.",
    note: "Yaponcha ovoz, ruscha subtitr. Rasmiy kanalda bepul faqat 1-qism",
    added: "2026-12-12",
    episodes: eps([["1-qism", "AZNJLYnq73Y"]])
  },
  {
    id: "how-to-keep-a-mummy", sub: true,
    title: "Mumiyani qanday boqish kerak",
    alt: "Руководство по воспитанию мумии",
    orig: "How to Keep a Mummy (Miira no Kaikata)",
    type: "anime", format: "Serial",
    year: 2018, season: "qish", status: "finished", total: 12,
    age: "6+", lang: "Yaponcha, rus subtitrli", studio: "8bit",
    genres: ["Komediya", "Kundalik hayot", "Fantastika"],
    desc: "Sayohatchi otasi Misrdan o'smir Sora Kashivagiga g'alati sovg'a jo'natadi — qutidan kaftdek keladigan jajji mumiya chiqadi. Sora uni Mii-kun deb ataydi va do'stlari bilan birga unga g'amxo'rlik qila boshlaydi. Juda yoqimli va iliq anime.",
    note: "Yaponcha ovoz, ruscha subtitr. Rasmiy kanalda bepul faqat 1-qism",
    added: "2026-12-12",
    episodes: eps([["1-qism", "tS09AmLPyoE"]])
  },
  {
    id: "place-further-than-universe", sub: true,
    title: "Koinotdan ham uzoqroq joy",
    alt: "Дальше, чем космос",
    orig: "A Place Further Than the Universe (Sora yori mo Tooi Basho)",
    type: "anime", format: "Serial",
    year: 2018, season: "qish", status: "finished", total: 13,
    age: "12+", lang: "Yaponcha, rus subtitrli", studio: "Madhouse",
    genres: ["Sarguzasht", "Drama", "Komediya"],
    desc: "Mari Tamaki yoshligini behuda o'tkazmaslik uchun nimadir katta ish qilishni orzu qiladi, lekin doim qo'rqadi. Bir kuni u Antarktidaga — onasi bedarak yo'qolgan joyga borishni maqsad qilgan Shirase bilan tanishadi. To'rt qiz imkonsizdek tuyulgan safarga tayyorlana boshlaydi.",
    note: "Yaponcha ovoz, ruscha subtitr. Rasmiy kanalda bepul faqat 1-qism",
    added: "2026-12-12",
    episodes: eps([["1-qism", "8RlHm9IpB3M"]])
  },
  {
    id: "laid-back-camp", sub: true,
    title: "Shinam lager",
    alt: "Уютный поход",
    orig: "Laid-Back Camp (Yuru Camp)",
    type: "anime", format: "Serial",
    year: 2018, season: "qish", status: "finished", total: 12,
    age: "6+", lang: "Yaponcha, rus subtitrli", studio: "C-Station",
    genres: ["Kundalik hayot", "Komediya"],
    desc: "Yolg'iz chodir tikib, tabiatda dam olishni yaxshi ko'radigan Rin Fudzi tog'i etagida lagerga chiqadi. U yerda yo'lini yo'qotgan quvnoq qiz Nadeshiko bilan tanishadi. Shundan so'ng qizlar birga sayohat qila boshlaydi: issiq ovqat, chiroyli manzaralar va sokin qishki tabiat.",
    note: "Yaponcha ovoz, ruscha subtitr. Rasmiy kanalda bepul faqat 1-qism",
    added: "2026-12-12",
    episodes: eps([["1-qism", "j3ll2swH_cE"]])
  },

  /* ---- Ruscha subtitr YouTube'ning o'z subtitr yo'lagida (cc: "ru" — pleyer o'zi yoqadi) ----
     Manbalar: rasmiy GUNDAM CHANNEL INTL (Bandai Namco) va Crunchyroll kanallari.
     Videolarda bir nechta ovoz bo'lishi mumkin, lekin asl (pleyer yoqadigan) ovoz — yaponcha. */
  {
    id: "gundam-unicorn", sub: true, cc: "ru",
    title: "Gundam Unikorn RE:0096",
    alt: "Мобильный воин Гандам Единорог RE:0096",
    orig: "Mobile Suit Gundam Unicorn RE:0096",
    type: "anime", format: "Serial",
    year: 2016, season: "bahor", status: "finished", total: 22,
    age: "12+", lang: "Yaponcha, rus subtitrli", studio: "Sunrise",
    genres: ["Mexa", "Ilmiy-fantastika", "Jangari", "Drama"],
    desc: "Koinot asri 0096-yil. «Industrial Seven» koloniyasida o'qiydigan oddiy yigit Banaje Links sirli qiz Odri Bern bilan tanishadi va tasodifan RX-0 «Unikorn» Gundamining uchuvchisiga aylanadi. Bu robot butun insoniyat taqdirini o'zgartira oladigan «Laplas qutisi» siriga kalit ekan.",
    note: "Yaponcha ovoz, ruscha subtitr (o'zi yoqiladi). Rasmiy kanalda 22 qismning hammasi bor",
    added: "2026-12-13",
    episodes: eps([
      ["1-qism", "9isbRbLD2GE"], ["2-qism", "oLt-HsDa4yc"], ["3-qism", "cRJMt9h-S9A"], ["4-qism", "7g0x6YeRFzs"],
      ["5-qism", "4QGubWs8zRA"], ["6-qism", "mxgm2VxpGds"], ["7-qism", "KY75kmnHp1I"], ["8-qism", "SG7xRduIzGE"],
      ["9-qism", "dEHKf9RLyYw"], ["10-qism", "V1mSPIKwnpw"], ["11-qism", "OlK4Cl6Og6Y"], ["12-qism", "X2jNYdHCkEI"],
      ["13-qism", "bjm8Fx1fkZ8"], ["14-qism", "RveC7fPRX18"], ["15-qism", "15dfvJO6koY"], ["16-qism", "k99rDwvXmXM"],
      ["17-qism", "PM1h-keZk4E"], ["18-qism", "4iuw5pRPUWw"], ["19-qism", "D1uteeMC9As"], ["20-qism", "pNYHgrbCHag"],
      ["21-qism", "tgXFTJZxoLA"], ["22-qism", "tn967iE1pn8"]
    ])
  },
  {
    id: "gundam-ibo", sub: true, cc: "ru",
    title: "Gundam: Temir qonli yetimlar",
    alt: "Мобильный воин Гандам: Железнокровные сироты",
    orig: "Mobile Suit Gundam: Iron-Blooded Orphans",
    type: "anime", format: "Serial",
    year: 2015, season: "kuz", status: "finished", total: 50,
    age: "16+", lang: "Yaponcha, rus subtitrli", studio: "Sunrise",
    genres: ["Mexa", "Ilmiy-fantastika", "Jangari", "Drama"],
    desc: "Marsdagi xususiy harbiy kompaniyada xizmat qiladigan bolalar — sokin uchuvchi Mikazuki va ularning yetakchisi Orga — kattalarning xiyonatiga qarshi isyon ko'tarib, o'zlarining «Tekkadan» jamoasini tuzadi. Ular Mars mustaqilligi uchun kurashayotgan qiz Kudeliyani Yerga yetkazish vazifasini oladi.",
    note: "Yaponcha ovoz, ruscha subtitr (o'zi yoqiladi). Rasmiy kanalda bepul faqat 1-qism",
    added: "2026-12-13",
    episodes: eps([["1-qism", "QurnL3bCllY"]])
  },
  {
    id: "apothecary-diaries", sub: true, cc: "ru",
    title: "Dorishunos qizning kundaligi",
    alt: "Монолог фармацевта",
    orig: "The Apothecary Diaries (Kusuriya no Hitorigoto)",
    type: "anime", format: "Serial",
    year: 2023, season: "kuz", status: "ongoing", total: 48,
    age: "12+", lang: "Yaponcha, rus subtitrli", studio: "TOHO animation Studio, OLM",
    genres: ["Detektiv", "Tarixiy", "Drama"],
    desc: "Dorishunosning qizi Maomaoni o'g'irlab, imperator saroyining ichki qismiga xizmatkor qilib sotib yuborishadi. U ko'zga tashlanmay yashamoqchi, lekin dori va zaharlarni juda yaxshi bilgani uchun saroydagi sirli kasalliklar va jinoyatlarni ochishga majbur bo'ladi.",
    note: "Yaponcha ovoz, ruscha subtitr (o'zi yoqiladi). Rasmiy kanalda 1-qism va 3-mavsum boshlanishi bor",
    added: "2026-12-13",
    episodes: eps([["1-qism", "EHRmWyzIpSw"], ["3-mavsum, 1-qism", "iCi9g9ieMYA"]])
  },
  {
    id: "black-clover", sub: true, cc: "ru", ruAudio: true,
    title: "Qora beda",
    alt: "Чёрный клевер",
    orig: "Black Clover",
    type: "anime", format: "Serial",
    year: 2017, season: "kuz", status: "finished", total: 170,
    age: "12+", lang: "Yaponcha, rus subtitrli", studio: "Pierrot",
    genres: ["Jangari", "Fantastika", "Sarguzasht", "Komediya"],
    desc: "Hamma sehrga ega bo'lgan dunyoda yetim bola Asta umuman sehrsiz tug'iladi. Shunga qaramay u do'sti va raqibi, iste'dodli Yuno bilan birga mamlakatdagi eng kuchli sehrgar — Sehrgar qirol bo'lishni orzu qiladi. Bir kuni Asta qo'liga sirli besh bargli bedali sehr kitobi tushadi.",
    note: "Yaponcha ovoz, ruscha subtitr (o'zi yoqiladi). 1-qismda rasmiy ruscha ovoz ham bor: «⚙ Ovozni tanlash» tugmasi. Rasmiy kanalda 1-qism va 2-mavsum boshlanishi bor",
    added: "2026-12-13",
    // 2-mavsum videosida ruscha ovoz yo'lagi yo'q — shu qismda tugma chiqmaydi
    episodes: [{ title: "1-qism", youtube: ytLink("JxpVIn26nfk") }, { title: "2-mavsum, 1-qism", youtube: ytLink("Y3gDKzPTtpY"), ruAudio: false }]
  },
  {
    id: "dress-up-darling", sub: true, cc: "ru",
    title: "Chinni qo'g'irchoq oshiq bo'ldi",
    alt: "Эта фарфоровая кукла влюбилась",
    orig: "My Dress-Up Darling (Sono Bisque Doll wa Koi wo Suru)",
    type: "anime", format: "Serial",
    year: 2022, season: "qish", status: "ongoing", total: 24,
    age: "16+", lang: "Yaponcha, rus subtitrli", studio: "CloverWorks",
    genres: ["Romantika", "Komediya", "Maktab"],
    desc: "Kamgap o'quvchi Vakana Godjo an'anaviy yapon qo'g'irchoqlari yasashni yaxshi ko'radi, lekin buni hammadan yashiradi. Bir kuni sinfning eng mashhur qizi Marin Kitagava uning sirini bilib qoladi va kosplay uchun libos tikib berishni so'raydi.",
    note: "Yaponcha ovoz, ruscha subtitr (o'zi yoqiladi). Rasmiy kanalda bepul faqat dastlabki qismlar bor",
    added: "2026-12-13",
    episodes: eps([["1-qism", "L76gVFxtfi8"], ["2-qism", "aIqSI-cYtjM"], ["3-qism", "cUtNbkuJbmI"]])
  },
  {
    id: "darling-in-the-franxx", cc: "ru", ruAudio: true,
    title: "Franksdagi sevgilim",
    alt: "Милый во Франксе",
    orig: "DARLING in the FRANXX",
    type: "anime", format: "Serial",
    year: 2018, season: "qish", status: "finished", total: 24,
    age: "16+", lang: "Rus tilida", studio: "Trigger, CloverWorks",
    genres: ["Mexa", "Ilmiy-fantastika", "Romantika", "Drama"],
    desc: "Uzoq kelajakda bolalar «Franks» deb ataluvchi ulkan robotlarni juft bo'lib boshqarib, insoniyatni dahshatli maxluqlardan himoya qiladi. Uchuvchilikka yaramay qolgan Xiro shoxli sirli qiz Zero Tu bilan tanishadi va u bilan birga yana jangga qaytadi.",
    note: "Rasmiy ruscha ovoz bor: video ostidagi «⚙ Ovozni tanlash» tugmasi bilan yoqiladi. Yaponcha ovozda ruscha subtitr ham bor. Rasmiy kanalda bepul faqat 1-qism",
    added: "2026-12-13",
    episodes: eps([["1-qism", "UA-WsGa8TmQ"]])
  },
  {
    id: "magic-knight-rayearth", sub: true, cc: "ru",
    title: "Sehrli ritsar Reyert",
    alt: "Волшебный рыцарь Рейрасу",
    orig: "Magic Knight Rayearth",
    type: "anime", format: "Serial",
    year: 1994, season: "kuz", status: "finished", total: 49,
    age: "12+", lang: "Yaponcha, rus subtitrli", studio: "TMS Entertainment",
    genres: ["Fantastika", "Sarguzasht", "Mexa"],
    desc: "Tokio minorasiga sayohatga kelgan uch o'quvchi qiz — Xikaru, Umi va Fuu — bir lahzada sehrli Sefiro dunyosiga tushib qoladi. Ular afsonaviy Sehrli ritsarlarga aylanib, malika Emeraudni qutqarishi kerak. CLAMP mualliflarining mashhur klassik animesi.",
    note: "Yaponcha ovoz, ruscha subtitr (o'zi yoqiladi). Rasmiy kanalda bepul faqat dastlabki qismlar bor",
    added: "2026-12-13",
    episodes: eps([["1-qism", "zL3ZY2cTsl0"], ["2-qism", "Lzncql2NAYY"], ["3-qism", "73k_5FNpWvU"]])
  },
  {
    id: "gachiakuta", cc: "ru", ruAudio: true,
    title: "Gachiakuta",
    alt: "Гачиакута",
    orig: "Gachiakuta",
    type: "anime", format: "Serial",
    year: 2025, season: "yoz", status: "finished", total: 24,
    age: "16+", lang: "Rus tilida", studio: "Bones Film",
    genres: ["Jangari", "Fantastika"],
    desc: "Osmondagi shaharning kambag'al chekkasida yashovchi Rudo qilmagan qotillikda ayblanib, «Tubsizlik»ka — chiqindilar tashlanadigan dahshatli quyi dunyoga uloqtiriladi. U yerda Rudo eski buyumlarga kuch bera olish qobiliyatini topadi va axlatdan tug'ilgan maxluqlarga qarshi kurashadi.",
    note: "Rasmiy ruscha ovoz bor: video ostidagi «⚙ Ovozni tanlash» tugmasi bilan yoqiladi. Yaponcha ovozda ruscha subtitr ham bor. Rasmiy kanalda bepul faqat dastlabki qismlar bor",
    added: "2026-12-13",
    episodes: eps([["1-qism", "D261aPLKOuk"], ["2-qism", "RzEr05A7vqM"], ["3-qism", "ZrviaMNxnBk"]])
  },
  {
    id: "psyren", sub: true, cc: "ru",
    title: "Sayren",
    alt: "Сайрен",
    orig: "PSYREN",
    type: "anime", format: "Serial",
    year: 2026, season: "kuz", status: "ongoing", total: 24,
    age: "16+", lang: "Yaponcha, rus subtitrli", studio: "Satelight",
    genres: ["Jangari", "Sarguzasht", "Ilmiy-fantastika", "Mistika"],
    desc: "O'quvchi Ageha Yoshina telefon budkasida sirli qizil telefon kartasini topib oladi. Bir necha kundan so'ng xuddi shunday kartasi bo'lgan bolalikdagi do'sti Sakurako izsiz yo'qoladi. Uni qidirgan Ageha butun mamlakatdagi sirli yo'qolishlar ortida turgan «Psyren» tashkilotiga duch keladi va o'limli o'yin boshlanadi.",
    note: "Yaponcha ovoz, ruscha subtitr (o'zi yoqiladi). Rasmiy kanalda bepul faqat 1-qism",
    added: "2026-12-14",
    episodes: eps([["1-qism", "9zK-on2SSd8"]])
  },
  {
    id: "onmyo-kaiten", sub: true, cc: "ru",
    title: "Onmyo Kayten: Qayta tug'ilish",
    alt: "Онмё Кайтэн: Перерождение",
    orig: "Onmyo Kaiten Re:Birth Verse",
    type: "anime", format: "Serial",
    year: 2025, season: "yoz", status: "finished", total: 12,
    age: "16+", lang: "Yaponcha, rus subtitrli", studio: "david production",
    genres: ["Jangari", "Fantastika", "Tarixiy"],
    desc: "Bezori o'quvchi Takeru baxtsiz hodisadan so'ng qadimiy Kioto — Xeyan poytaxtining g'ayrioddiy, texnologik variantiga tushib qoladi. U yerda tushlarida ko'p ko'rgan Tsukimiya ismli qiz bilan uchrashadi, ammo ikkalasi ham jin-maxluq qo'lida halok bo'ladi. Takeru uyg'onib, vaqtni orqaga qaytara olishini tushunadi va Tsukimiyani qutqarish uchun onmyo sehrini o'rganadi.",
    note: "Yaponcha ovoz, ruscha subtitr (o'zi yoqiladi). Rasmiy kanalda bepul faqat 1-qism",
    added: "2026-12-14",
    episodes: eps([["1-qism", "SUDs7eXMnp0"]])
  },
  {
    id: "cute-girl-heros-party", sub: true, cc: "ru",
    title: "Qahramonlar jamoasidagi go'zal qizga sevgi izhor qildim",
    alt: "В отряде героя была милая девушка, и я признался ей в любви",
    orig: "There was a Cute Girl in the Hero's Party, so I Tried Confessing to Her",
    type: "anime", format: "Serial",
    year: 2026, season: "qish", status: "finished", total: 13,
    age: "12+", lang: "Yaponcha, rus subtitrli", studio: "Gekkou",
    genres: ["Isekai", "Komediya", "Romantika", "Fantastika"],
    desc: "O'rta darajadagi iblis bo'lib qayta tug'ilgan Yukining bitta vazifasi bor — qahramonlar jamoasini yo'q qilish. Lekin u jamoadagi ruhoniy qiz Sesiliyani ko'rib, unga butun qalbi bilan oshiq bo'lib qoladi. Endi bu sevib qolgan iblis, Iblislar qiroliga xiyonat qilish evaziga bo'lsa ham, unga sevgisini izhor qilmoqchi.",
    note: "Yaponcha ovoz, ruscha subtitr (o'zi yoqiladi). Rasmiy kanalda bepul faqat dastlabki qismlar bor",
    added: "2026-12-14",
    episodes: eps([["1-qism", "ZIeZ1FQqk24"], ["2-qism", "gjsqZu9Vmgc"], ["3-qism", "B4yha4Iboqg"]])
  },
  {
    id: "worlds-strongest-witch", sub: true, cc: "ru",
    title: "Dunyodagi eng kuchli sehrgar qiz",
    alt: "Сильнейшая ведьма в мире",
    orig: "The World's Strongest Witch (Sekai Saikyou no Majo, Hajimemashita)",
    type: "anime", format: "Serial",
    year: 2026, season: "kuz", status: "ongoing", total: 12,
    age: "12+", lang: "Yaponcha, rus subtitrli", studio: "Bridge",
    genres: ["Jangari", "Komediya", "Fantastika"],
    desc: "Oilasi undan voz kechgan Lorna o'zining noyob SSS darajali «Internet» qobiliyati yordamida ozodlikka chiqadi va dunyo bo'ylab sayohatga otlanadi. Uning qobiliyati boshqa dunyodagi internetdan foydalanish va xudolar bilan «yozishish» imkonini beradi — bu esa har qanday muammoni hal qila oladi.",
    note: "Yaponcha ovoz, ruscha subtitr (o'zi yoqiladi). Rasmiy kanalda bepul faqat dastlabki qismlar bor",
    added: "2026-12-14",
    episodes: eps([["1-qism", "rafBEhZQDxc"], ["2-qism", "83QiS_Aay_8"], ["3-qism", "hv8VhmgItCg"]])
  },
  {
    id: "black-cat-witch-classroom", sub: true, cc: "ru",
    title: "Qora mushuk va sehrgar qiz sinfi",
    alt: "Класс чёрного кота и ведьмы",
    orig: "The Classroom of a Black Cat and a Witch (Kuroneko to Majo no Kyoushitsu)",
    type: "anime", format: "Serial",
    year: 2026, season: "bahor", status: "finished", total: 24,
    age: "12+", lang: "Yaponcha, rus subtitrli", studio: "LIDENFILMS",
    genres: ["Fantastika", "Komediya", "Jangari"],
    desc: "Shogird sehrgar qiz Spika Virgo hech qanday sehr qila olmaydi. Orzusidagi akademiyaga kirish uchun ustoz kerak, lekin uning na puli, na tanishi bor. Shunda uning oldida sehr qila oladigan, gapiradigan sirli qora mushuk paydo bo'ladi — Spika sehr o'rganmoqchi, mushuk esa la'natdan qutulmoqchi.",
    note: "Yaponcha ovoz, ruscha subtitr (o'zi yoqiladi). Rasmiy kanalda bepul faqat 1-qism",
    added: "2026-12-14",
    episodes: eps([["1-qism", "kH1j8j5Fuuw"]])
  },
  {
    id: "meiji-gekken-1874", sub: true, cc: "ru",
    title: "Meydzi qilichlari: 1874",
    alt: "Мэйдзи Гэккэн: 1874",
    orig: "Meiji Gekken: 1874",
    type: "anime", format: "Serial",
    year: 2024, season: "qish", status: "finished", total: 10,
    age: "16+", lang: "Yaponcha, rus subtitrli", studio: "Tsumugi Akita Anime Lab",
    genres: ["Jangari", "Drama", "Tarixiy", "Detektiv"],
    desc: "1874-yil, samuraylar davri tugaganiga yetti yil bo'ldi. Sobiq samuray Shizuma Tokioda rikshachi bo'lib ishlaydi va urushda bedarak yo'qolgan qallig'ini qidiradi. Bir kuni u suiqasdning oldini oladi va yangi tuzilgan politsiyaga qo'shilib, hukumatni ag'darmoqchi bo'lgan qorong'u kuchlarga qarshi kurashadi.",
    note: "Yaponcha ovoz, ruscha subtitr (o'zi yoqiladi). Rasmiy kanalda bepul faqat dastlabki qismlar bor",
    added: "2026-12-14",
    episodes: eps([["1-qism", "Y9gBGIX1rOE"], ["2-qism", "L1Ac0tw2N90"], ["3-qism", "FgSevFLEXok"]])
  },
  {
    id: "dr-stone-stone-wars-special", sub: true,
    title: "Doktor Stoun: Tosh urushlari (maxsus son)",
    alt: "Доктор Стоун: Каменные войны (спецвыпуск)",
    orig: "Dr. STONE: Stone Wars Special",
    type: "anime", format: "Film",
    year: 2021, season: "qish", status: "finished",
    age: "12+", lang: "Yaponcha, rus subtitrli", studio: "TMS Entertainment",
    genres: ["Sarguzasht", "Ilmiy-fantastika", "Komediya"],
    desc: "«Doktor Stoun» 2-mavsumi — «Tosh urushlari»ning qisqacha mazmuni bitta maxsus sonda. Senku va uning ilm-fan qirolligi kuchli Tsukasa imperiyasiga qarshi qurolsiz, faqat aql va ixtirolar bilan kurashadi: telefon, tank va boshqa mo‘jizalar.",
    note: "Yaponcha ovoz, ruscha subtitr (videoning o'ziga yozilgan). Rasmiy kanaldagi maxsus son",
    added: "2026-12-16",
    youtube: ytLink("9ia_JMgRwJA")
  },
  {
    id: "shikimori", ruAudio: true,
    title: "Shikimori faqat yoqimtoy emas",
    alt: "Моя девушка не только милая",
    orig: "Shikimori's Not Just a Cutie / Kawaii dake ja Nai Shikimori-san",
    type: "anime", format: "Serial",
    year: 2022, season: "bahor", status: "finished", total: 12,
    age: "12+", lang: "Rus tilida", studio: "Doga Kobo",
    genres: ["Komediya", "Romantika", "Maktab", "Kundalik hayot"],
    desc: "Izumi — doim omadi yurmaydigan o'quvchi: unga har kuni biror falokat yopishadi. Uning qiz do'sti Shikimori esa juda shirin va mehribon. Lekin Izumi xavf ostida qolsa, u bir zumda jasur va «salqin» qahramonga aylanadi.",
    note: "Rasmiy ruscha ovoz bor: video ostidagi «⚙ Ovozni tanlash» tugmasi bilan yoqiladi. Rasmiy kanalda bepul faqat 1-qism",
    added: "2026-12-16",
    episodes: eps([["1-qism", "WCZkYw0d0WY"]])
  },
  {
    id: "shield-hero-2", ruAudio: true,
    title: "Qalqon qahramonining yuksalishi (2-mavsum)",
    alt: "Восхождение героя щита 2",
    orig: "The Rising of the Shield Hero Season 2 / Tate no Yuusha no Nariagari",
    type: "anime", format: "Serial",
    year: 2022, season: "bahor", status: "finished", total: 13,
    age: "16+", lang: "Rus tilida", studio: "Kinema Citrus",
    genres: ["Fantastika", "Isekai", "Jangari", "Sarguzasht"],
    desc: "Boshqa dunyoga chaqirilgan Naofumi — Qalqon qahramoni. Navbatdagi «To'lqin» falokatiga bir hafta qolganda qishloqqa sirli ko'rshapalaklar hujum qiladi. Uyg'ongan qadimiy maxluq — Ruh toshbaqasini to'xtatish kerak, lekin to'rt qahramondan faqat Naofumi yordamga rozi bo'ladi.",
    note: "2-mavsum. Rasmiy ruscha ovoz bor: video ostidagi «⚙ Ovozni tanlash» tugmasi bilan yoqiladi. Rasmiy kanalda bepul faqat 1-qism",
    added: "2026-12-16",
    episodes: eps([["1-qism", "0APqHPwZf-M"]])
  },
  {
    id: "noblesse", ruAudio: true,
    title: "Noblesse",
    alt: "Дворянство",
    orig: "Noblesse",
    type: "anime", format: "Serial",
    year: 2020, season: "kuz", status: "finished", total: 13,
    age: "16+", lang: "Rus tilida", studio: "Production I.G",
    genres: ["Jangari", "Mistika", "Maktab"],
    desc: "Qudratli zodagon Rai 820 yil uxlab, zamonaviy dunyoda uyg'onadi va hech narsani tushunmaydi. U sodiq xizmatkori Frankenshteyn direktor bo'lgan maktabga o'quvchi bo'lib kiradi. Ammo yangi do'stlarining tinch hayotiga xavfli sirli tashkilot tahdid sola boshlaydi.",
    note: "Rasmiy ruscha ovoz bor: video ostidagi «⚙ Ovozni tanlash» tugmasi bilan yoqiladi. Rasmiy kanalda bepul faqat 1-qism",
    added: "2026-12-16",
    episodes: eps([["1-qism", "eaavz51l87g"]])
  },
  {
    id: "sabikui-bisco", ruAudio: true,
    title: "Zangxo'r Bisko",
    alt: "Биско-ржавоед",
    orig: "Sabikui Bisco",
    type: "anime", format: "Serial",
    year: 2022, season: "qish", status: "finished", total: 12,
    age: "12+", lang: "Rus tilida", studio: "OZ",
    genres: ["Jangari", "Sarguzasht", "Fantastika"],
    desc: "Yaponiya hamma narsani yemiradigan zang bilan qoplangan cho'lga aylangan. Qidiruvdagi mohir kamonchi Bisko har qanday zangni yo'q qiladigan afsonaviy «Sabikui» qo'ziqorinini izlaydi. Unga ulkan qisqichbaqa va yosh shifokor Milo hamroh bo'ladi.",
    note: "Rasmiy ruscha ovoz bor: video ostidagi «⚙ Ovozni tanlash» tugmasi bilan yoqiladi. Rasmiy kanalda bepul faqat 1-qism",
    added: "2026-12-16",
    episodes: eps([["1-qism", "DP0RnPp9gNA"]])
  },
  {
    id: "tomodachi-game", ruAudio: true,
    title: "Do'stlar o'yini",
    alt: "Игра друзей",
    orig: "Tomodachi Game",
    type: "anime", format: "Serial",
    year: 2022, season: "bahor", status: "finished", total: 12,
    age: "16+", lang: "Rus tilida", studio: "Okuruto Noboru",
    genres: ["Psixologik", "Drama", "Detektiv"],
    desc: "Yuichi uchun do'stlik hamma narsadan qimmat. Bir kuni u va to'rt yaqin do'sti katta qarzni to'lash uchun g'alati «Do'stlar o'yini»ga majburan olib kelinadi. G'alaba qozonishning yagona yo'li — bir-biriga ishonish. Lekin ular orasida kimdir xoin bo'lib chiqadi.",
    note: "Rasmiy ruscha ovoz bor: video ostidagi «⚙ Ovozni tanlash» tugmasi bilan yoqiladi. Rasmiy kanalda bepul faqat 1-qism",
    added: "2026-12-16",
    episodes: eps([["1-qism", "JIDZmRtmmWI"]])
  },
  {
    id: "nyaight-living-cat", sub: true, cc: "ru",
    title: "Mushuklar bosqini",
    alt: "Ночь живых котов",
    orig: "Nyaight of the Living Cat",
    type: "anime", format: "Serial",
    year: 2025, season: "yoz", status: "finished", total: 12,
    age: "12+", lang: "Yaponcha, rus subtitrli", studio: "OLM",
    genres: ["Komediya", "Jangari", "Dahshat"],
    desc: "Yaqin kelajakda butun dunyoga g'alati kasallik tarqaladi: virus odamlarni mushukka aylantiradi! Agar yoqimtoy mushuk odamga erkalansa, u ham mushukka aylanib qoladi. Mushuklarni jonidan ortiq sevadigan bir guruh tirik qolganlar bu «dahshat»dan qochishga urinadi — lekin silagingiz kelib turgan xavfdan qanday himoyalanish mumkin?",
    note: "Yaponcha ovoz, ruscha subtitr (o'zi yoqiladi). Rasmiy kanalda bepul faqat 1-qism",
    added: "2026-12-15",
    episodes: eps([["1-qism", "f-8ZaR61MUw"]])
  },
  {
    id: "lycoris-recoil-friends", sub: true, cc: "ru",
    title: "Likoris Rekoyl: Do'stlar — vaqt o'g'rilari",
    alt: "Ликорис Рекойл: Друзья — воры времени",
    orig: "Lycoris Recoil -Friends are thieves of time.-",
    type: "anime", format: "Serial",
    year: 2025, season: "bahor", status: "finished", total: 6,
    age: "12+", lang: "Yaponcha, rus subtitrli", studio: "A-1 Pictures",
    genres: ["Komediya", "Kundalik hayot"],
    desc: "Mashhur «Likoris Rekoyl» animesi qahramonlari — quvnoq Chisato, jiddiy Takina va «LikoReko» kafesining boshqa xodimlari haqidagi qisqa kulgili hikoyalar. Bu safar otishmalar emas, kafedagi oddiy, lekin qiziqarli kundalik hayot.",
    note: "Yaponcha ovoz, ruscha subtitr (o'zi yoqiladi). Rasmiy kanalda 6 ta qisqa qismning hammasi bitta videoda",
    added: "2026-12-15",
    episodes: eps([["Barcha qismlar ketma-ket", "Er8gI7WK1wA"]])
  },
  {
    id: "beginning-after-the-end", sub: true, cc: "ru",
    title: "Oxirdan keyingi boshlanish",
    alt: "Начало после конца",
    orig: "The Beginning After the End (Saikyou no Ousama, Nidome no Jinsei wa Nani wo Suru?)",
    type: "anime", format: "Serial",
    year: 2025, season: "bahor", status: "finished", total: 12,
    age: "12+", lang: "Yaponcha, rus subtitrli", studio: "studio A-CAT",
    genres: ["Isekai", "Fantastika", "Jangari", "Sarguzasht"],
    desc: "Qudratli qirol Grey sirli o'limdan so'ng sehrli Dikaten qit'asida Artur Leyvin ismli chaqaloq bo'lib qayta tug'iladi. Oldingi hayotining bilimi va tajribasi o'zida qolgan Artur sehrni o'rganadi va o'tmishdagi xatolarini takrorlamaslikka harakat qiladi.",
    note: "Yaponcha ovoz, ruscha subtitr (o'zi yoqiladi). Rasmiy kanalda bepul faqat dastlabki qismlar bor",
    added: "2026-12-13",
    episodes: eps([["1-qism", "UGnH_Yzmemw"], ["2-qism", "_V5y6INNhtM"], ["3-qism", "FbSWnXSKKas"]])
  },
  {
    id: "witch-hat-atelier", sub: true, cc: "ru",
    title: "Sehrgar shlyapalar ustaxonasi",
    alt: "Мастерская ведьминых шляп",
    orig: "Witch Hat Atelier (Tongari Boushi no Atelier)",
    type: "anime", format: "Serial",
    year: 2026, season: "bahor", status: "finished", total: 13,
    age: "12+", lang: "Yaponcha, rus subtitrli", studio: "BUG FILMS",
    genres: ["Fantastika", "Sarguzasht", "Drama"],
    desc: "Sehr hamma uchun oddiy narsa bo'lgan dunyoda qishloq qizi Koko sehrgar bo'lishni orzu qiladi, lekin sehrgar bo'lib faqat tug'ilish mumkin, deb hisoblanadi. Bir kuni u sayyoh sehrgar Kifrining sehrini yashirincha ko'rib qoladi va sehrning ajoyib siri ochiladi.",
    note: "Yaponcha ovoz, ruscha subtitr (o'zi yoqiladi). Rasmiy kanalda bepul faqat 1-qism",
    added: "2026-12-13",
    episodes: eps([["1-qism", "QxRCVPqN7lw"]])
  },
  {
    id: "seventh-prince", sub: true, cc: "ru",
    title: "Yettinchi shahzoda bo'lib qayta tug'ildim",
    alt: "Перерождение в седьмого принца",
    orig: "I Was Reincarnated as the 7th Prince so I Can Take My Time Perfecting My Magical Ability",
    type: "anime", format: "Serial",
    year: 2024, season: "bahor", status: "finished", total: 12,
    age: "12+", lang: "Yaponcha, rus subtitrli", studio: "Tsumugi Akita Anime Lab",
    genres: ["Isekai", "Fantastika", "Jangari", "Komediya"],
    desc: "Sehrni jonidan ortiq sevgan, lekin oddiy xalqdan bo'lgani uchun iqtidorsiz deb hisoblangan sehrgar o'limidan so'ng qirollikning yettinchi shahzodasi Lloyd bo'lib qayta tug'iladi. Endi uning qonida ham, iste'dodida ham kamchilik yo'q — u sehrni xohlagancha o'rganishga kirishadi.",
    note: "Yaponcha ovoz, ruscha subtitr (o'zi yoqiladi). Rasmiy kanalda bepul faqat dastlabki qismlar bor",
    added: "2026-12-13",
    episodes: eps([["1-qism", "Lc4dnoC1huE"], ["2-qism", "QkYZe31szII"], ["3-qism", "FZHQ7kgfiVU"]])
  },
  {
    id: "one-final-thing", sub: true, cc: "ru",
    title: "Oxirgi bitta iltimosim bor",
    alt: "Можно напоследок попросить об одном?",
    orig: "May I Ask for One Final Thing? (Saigo ni Hitotsu dake Onegai Shite mo Yoroshii Deshou ka)",
    type: "anime", format: "Serial",
    year: 2025, season: "kuz", status: "finished", total: 13,
    age: "12+", lang: "Yaponcha, rus subtitrli", studio: "LIDENFILMS",
    genres: ["Jangari", "Komediya", "Fantastika", "Romantika"],
    desc: "Zodagon qiz Skarlet uzoq vaqt kuyovi — takabbur ikkinchi shahzodaning haqoratlariga chidab keldi. Bal paytida shahzoda unashuvni bekor qilib, uni qilmagan jinoyatda ayblaganida, Skarlet «oxirgi bitta iltimos» so'raydi — va shahzoda bilan uning do'stlarini mushtlari bilan jazolaydi.",
    note: "Yaponcha ovoz, ruscha subtitr (o'zi yoqiladi). Rasmiy kanalda bepul faqat dastlabki qismlar bor",
    added: "2026-12-13",
    episodes: eps([["1-qism", "TLyUUgBKnr8"], ["2-qism", "jVTbtzu-HkI"], ["3-qism", "sC5I-ixonDE"]])
  },
  {
    id: "monster-meat-milady", sub: true, cc: "ru",
    title: "Maxluq go'shtini uzating, xonim!",
    alt: "Подайте мясо монстра, миледи!",
    orig: "Pass the Monster Meat, Milady!",
    type: "anime", format: "Serial",
    year: 2025, season: "kuz", status: "finished", total: 12,
    age: "12+", lang: "Yaponcha, rus subtitrli", studio: "Asahi Production",
    genres: ["Fantastika", "Romantika", "Komediya"],
    desc: "Zodagon qiz Melfiyera g'alati odati bilan mashhur: u maxluqlarning go'shtini yeyishni yaxshi ko'radi, shuning uchun jamiyat uni «ochko'z yovuz qiz» deb ataydi. Bir kuni bazmda maxluq hujum qilganda, uni hamma qo'rqadigan «Qonxo'r gersog» qutqarib qoladi.",
    note: "Yaponcha ovoz, ruscha subtitr (o'zi yoqiladi). Rasmiy kanalda bepul faqat dastlabki qismlar bor",
    added: "2026-12-13",
    episodes: eps([["1-qism", "XLDkMqui_HY"], ["2-qism", "d_idtmlZh0I"], ["3-qism", "l8GtOl3CyUw"]])
  },
  {
    id: "villainess-neighbor-prince", sub: true, cc: "ru",
    title: "Yovuz qizni qo'shni qirollik shahzodasi sevib qoldi",
    alt: "Злодейку обожает принц соседнего королевства",
    orig: "The Villainess Is Adored by the Prince of the Neighbor Kingdom",
    type: "anime", format: "Serial",
    year: 2026, season: "qish", status: "finished", total: 12,
    age: "12+", lang: "Yaponcha, rus subtitrli", studio: "Studio DEEN",
    genres: ["Isekai", "Romantika", "Fantastika"],
    desc: "Tiararoza to'y arafasida birdan o'tgan hayotini eslaydi va sevimli o'yinidagi baxtsiz taqdirli «yovuz qiz» bo'lib qayta tug'ilganini tushunadi. U umidini yo'qotay deganda, qo'shni Akvastid qirolligining valiahd shahzodasi unga kutilmaganda qo'l so'raydi.",
    note: "Yaponcha ovoz, ruscha subtitr (o'zi yoqiladi). Rasmiy kanalda bepul faqat dastlabki qismlar bor",
    added: "2026-12-13",
    episodes: eps([["1-qism", "GB620v7eU6c"], ["2-qism", "V_DyZ00ve5Q"], ["3-qism", "_36BbVsJJUk"]])
  },
  {
    id: "exiled-heavy-knight", sub: true, cc: "ru",
    title: "Quvilgan og'ir ritsar o'yin sirlarini biladi",
    alt: "Изгнанный тяжёлый рыцарь знает секреты игры",
    orig: "The Exiled Heavy Knight Knows How to Game the System",
    type: "anime", format: "Serial",
    year: 2026, season: "yoz", status: "ongoing", total: 26,
    age: "12+", lang: "Yaponcha, rus subtitrli", studio: "GoHands",
    genres: ["Isekai", "Jangari", "Fantastika"],
    desc: "Mashhur qilichbozlar oilasida tug'ilgan Elimasga «yaroqsiz» deb hisoblanadigan og'ir ritsar sinfi tushadi va oilasi uni haydab yuboradi. Shunda u o'tgan hayotini eslaydi: bu dunyo u bir paytlar mukammal o'zlashtirgan VR o'yinning aynan o'zi ekan. Endi o'yin bilimlari bilan u «eng zaif» sinfning kuchini isbotlamoqchi.",
    note: "Yaponcha ovoz, ruscha subtitr (o'zi yoqiladi). Rasmiy kanalda bepul faqat 1-qism",
    added: "2026-12-13",
    episodes: eps([["1-qism", "PVAHm2dIPoo"]])
  },
  {
    id: "new-saga", sub: true, cc: "ru",
    title: "Yangi saga",
    alt: "Новая сага",
    orig: "New Saga (Tsuyokute New Saga)",
    type: "anime", format: "Serial",
    year: 2025, season: "yoz", status: "finished", total: 12,
    age: "12+", lang: "Yaponcha, rus subtitrli", studio: "Studio Massket",
    genres: ["Sarguzasht", "Fantastika", "Jangari"],
    desc: "Shafqatsiz urushdan so'ng sehrli qilichboz Kayl Iblislar qirolini yengadi, lekin o'zi o'lim to'shagida qoladi. Sirli qizil kristall uni to'rt yil orqaga — vayron bo'lmagan ona qishlog'iga qaytaradi. Kelajakni bilgan Kayl yaqinlarini qutqarish va taqdirni o'zgartirishga ahd qiladi.",
    note: "Yaponcha ovoz, ruscha subtitr (o'zi yoqiladi). Rasmiy kanalda bepul faqat dastlabki qismlar bor",
    added: "2026-12-13",
    episodes: eps([["1-qism", "0MHRPs9RwFc"], ["2-qism", "gWAqC762wt8"], ["3-qism", "3wZA2YJqXuw"]])
  },
  {
    id: "kaya-chan", sub: true, cc: "ru",
    title: "Kaya-chan qo'rqinchli emas",
    alt: "Кая-тян совсем не страшная",
    orig: "Kaya-chan Isn't Scary (Kaya-chan wa Kowakunai)",
    type: "anime", format: "Serial",
    year: 2026, season: "qish", status: "finished", total: 12,
    age: "12+", lang: "Yaponcha, rus subtitrli", studio: "East Fish Studio",
    genres: ["Komediya", "Dahshat", "Kundalik hayot", "Mistika"],
    desc: "Bog'chaga qatnaydigan kichkina Kaya-chan arvohlarni ko'ra oladi va do'stlari hamda oilasini ta'qib qilgan yovuz ruhlarni yashirincha mushtlab haydaydi. Hech kim uni tushunmaydi va sho'x bola deb o'ylaydi — toki tarbiyachisi Chie uning sirini bilib qolguncha.",
    note: "Yaponcha ovoz, ruscha subtitr (o'zi yoqiladi). Rasmiy kanalda bepul faqat dastlabki qismlar bor",
    added: "2026-12-13",
    episodes: eps([["1-qism", "pot5jSMfUZQ"], ["2-qism", "coqPApag-sc"], ["3-qism", "RuVXPOXt4nk"]])
  },
  {
    id: "goodbye-lara", sub: true, cc: "ru",
    title: "Alvido, Lara",
    alt: "Прощай, Лара",
    orig: "Goodbye, Lara (Sayonara Lara)",
    type: "anime", format: "Serial",
    year: 2026, season: "yoz", status: "finished", total: 12,
    age: "12+", lang: "Yaponcha, rus subtitrli", studio: "Kinema Citrus",
    genres: ["Drama", "Fantastika", "Romantika"],
    desc: "Qadim zamonlarda suv parisi malika Lara quruqlikdagi shahzodaga oshiq bo'lgan va sehrli dori bilan odamga aylangan. Lekin chin sevgini topa olmay, dengiz ko'pigiga aylanib ketgan. Oradan ikki yuz yil o'tib, Lara yana uyg'onadi. «Suv parisi» ertagining yangi, zamonaviy davomi.",
    note: "Yaponcha ovoz, ruscha subtitr (o'zi yoqiladi). Rasmiy kanalda bepul faqat 1-qism",
    added: "2026-12-13",
    episodes: eps([["1-qism", "Vb7OUP9bxfM"]])
  },
  {
    id: "looking-for-a-zombie", sub: true, cc: "ru",
    title: "#Zombi qidiryapman",
    alt: "#Ищу зомби",
    orig: "#I'm Looking For a Zombie (#Zombie Sagashitemasu)",
    type: "anime", format: "Serial",
    year: 2026, season: "kuz", status: "ongoing", total: 12,
    age: "16+", lang: "Yaponcha, rus subtitrli", studio: "Studio Comet",
    genres: ["Jangari", "Komediya", "Dahshat", "Mistika"],
    desc: "Zombilar vayron qilgan shahar Aki va do'stlari uchun qo'rqinchli emas, balki qiziqarli sarguzasht maydoni. Eski dunyo va insoniyatni yo'q qilgan sirli kasallik haqidagi hikoyalarni eshitib o'sgan Aki bedarak yo'qolgan otasini qidirib, xavfsiz qishlog'idan tashqariga chiqadi.",
    note: "Yaponcha ovoz, ruscha subtitr (o'zi yoqiladi). Rasmiy kanalda bepul faqat dastlabki qismlar bor",
    added: "2026-12-13",
    episodes: eps([["1-qism", "9NH6l_pKlYM"], ["2-qism", "JtJegycxF3w"], ["3-qism", "MWKDq4bH2OA"]])
  },
  {
    id: "sentenced-to-be-a-hero", sub: true, cc: "ru",
    title: "Jazosi — qahramonlik",
    alt: "Приговорённый быть героем",
    orig: "Sentenced to Be a Hero (Yuusha Kei ni Shosu)",
    type: "anime", format: "Serial",
    year: 2026, season: "qish", status: "finished", total: 12,
    age: "16+", lang: "Yaponcha, rus subtitrli", studio: "Studio KAI",
    genres: ["Jangari", "Drama", "Fantastika"],
    desc: "Bu dunyoda «qahramon» bo'lish — jazo. Ma'budani o'ldirishda ayblangan Kisilo jazo bo'linmasida cheksiz maxluqlar to'dasiga qarshi kurashadi: u o'lsa ham qayta tiriltirilib, yana jangga yuboriladi. Bir kuni u sirli yangi ma'buda bilan uchrashadi va bu ittifoq hamma narsani o'zgartiradi.",
    note: "Yaponcha ovoz, ruscha subtitr (o'zi yoqiladi). Rasmiy kanalda bepul faqat dastlabki qismlar bor (1-qism uzaytirilgan, ~58 daqiqa)",
    added: "2026-12-13",
    episodes: eps([["1-qism", "JWkxvaR3AhU"], ["2-qism", "zu-ZeAFzUIg"], ["3-qism", "QWPXtuJFT4g"]])
  },
  {
    id: "overgeared", sub: true, cc: "ru",
    title: "Afsonaviy temirchi",
    alt: "Легендарный кузнец",
    orig: "Overgeared (Tempal: Item no Chikara)",
    type: "anime", format: "Serial",
    year: 2026, season: "kuz", status: "ongoing", total: 12,
    age: "12+", lang: "Yaponcha, rus subtitrli", studio: "J.C.STAFF",
    genres: ["Jangari", "Sarguzasht", "Fantastika", "Komediya"],
    desc: "Hayotda ham, «Satisfy» virtual o'yinida ham omadi yurmagan Shin Yonu (laqabi Grid) bir kuni kuchli buyumni topib, noyob «Pagma vorisi» unvonini oladi. Endi u eng zo'r qurollarni yasay oladigan afsonaviy temirchi — lekin shon-shuhrat bilan birga muammolar ham ko'payadi.",
    note: "Yaponcha ovoz, ruscha subtitr (o'zi yoqiladi). Rasmiy kanalda bepul faqat 1-qism",
    added: "2026-12-13",
    episodes: eps([["1-qism", "5LM0iTQrnP4"]])
  },
  {
    id: "agents-four-seasons", sub: true, cc: "ru",
    title: "To'rt fasl elchilari: Bahor raqsi",
    alt: "Агенты четырёх сезонов: Танец весны",
    orig: "Agents of the Four Seasons: Dance of Spring (Shunkashuutou Daikousha: Haru no Mai)",
    type: "anime", format: "Serial",
    year: 2026, season: "bahor", status: "finished", total: 14,
    age: "12+", lang: "Yaponcha, rus subtitrli", studio: "WIT STUDIO",
    genres: ["Drama", "Fantastika", "Romantika"],
    desc: "Bahor elchisi Xinagiku o'g'irlab ketilgach, dunyodan bahor yo'qoladi va tugamas qish boshlanadi. Uning sodiq qo'riqchisi Sakura yillar davomida uni qidiradi. Bir kuni Xinagiku birdan qaytib keladi va ikkovi yo'qolgan faslni qaytarish uchun yo'lga chiqadi.",
    note: "Yaponcha ovoz, ruscha subtitr (o'zi yoqiladi). Rasmiy kanalda bepul faqat dastlabki qismlar bor",
    added: "2026-12-13",
    episodes: eps([["1-qism", "4twoCzTQiF0"], ["2-qism", "Z8NMnn5dG2g"], ["3-qism", "bQ2R6DRauKg"]])
  },
  {
    id: "dark-moon", sub: true, cc: "ru",
    title: "Qora oy: Oy mehrobi",
    alt: "Тёмная луна: Кровавый алтарь",
    orig: "DARK MOON: THE BLOOD ALTAR",
    type: "anime", format: "Serial",
    year: 2026, season: "qish", status: "finished", total: 12,
    age: "12+", lang: "Yaponcha, rus subtitrli", studio: "TROYCA",
    genres: ["Mistika", "Fantastika", "Romantika", "Maktab"],
    desc: "Dengiz bo'yidagi Riverfild shahridagi Desellis akademiyasida yettita sirli yigit o'qiydi — ularning barchasi vampir. Vampirlarni yomon ko'radigan Suxa ismli qiz akademiyaga ko'chib kelgach, yigitlar unga talpina boshlaydi, shaharda esa g'alati voqealar ro'y beradi.",
    note: "Yaponcha ovoz, ruscha subtitr (o'zi yoqiladi). Rasmiy kanalda bepul faqat dastlabki qismlar bor",
    added: "2026-12-13",
    episodes: eps([["1-qism", "0sOvKASEtPo"], ["2-qism", "ykyDk6I4-Qs"], ["3-qism", "OD_hBjwtik8"]])
  },
  {
    id: "black-torch", sub: true, cc: "ru",
    title: "Qora mash'al",
    alt: "Чёрный факел",
    orig: "BLACK TORCH",
    type: "anime", format: "Serial",
    year: 2026, season: "yoz", status: "finished", total: 12,
    age: "16+", lang: "Yaponcha, rus subtitrli", studio: "100studio",
    genres: ["Jangari", "Fantastika", "Sarguzasht"],
    desc: "Ninjalar avlodidan bo'lgan o'smir Jiro Azuma hayvonlar bilan gaplasha oladi. Bir kuni u yarador qora mushuk Ragoni qutqaradi — u esa afsonaviy «Halokat qora yulduzi» degan qudratli ruh ekan. Endi Jiro josuslik byurosi bilan birga Ragoning kuchini qo'lga kiritmoqchi bo'lgan yovuz ruhlarga qarshi kurashadi.",
    note: "Yaponcha ovoz, ruscha subtitr (o'zi yoqiladi). Rasmiy kanalda bepul faqat 1-qism",
    added: "2026-12-13",
    episodes: eps([["1-qism", "0JVKMVlFOXo"]])
  },
  {
    id: "hana-kimi", sub: true, cc: "ru",
    title: "Yigitlar maktabidagi qiz",
    alt: "Хана-Кими",
    orig: "Hana-Kimi (Hanazakari no Kimitachi e)",
    type: "anime", format: "Serial",
    year: 2026, season: "qish", status: "finished", total: 12,
    age: "12+", lang: "Yaponcha, rus subtitrli", studio: "Signal.MD",
    genres: ["Romantika", "Komediya", "Maktab"],
    desc: "Mizuki Ashiya o'zining sevimli sportchisi — balandlikka sakrovchi Izumi Sanoni ko'rish uchun yigit qiyofasiga kirib, faqat o'g'il bolalar o'qiydigan internatga o'qishga kiradi. Lekin Sano sportni tashlab qo'ygan ekan! Endi Mizuki sirini saqlab, uni yana sportga qaytarishga urinadi.",
    note: "Yaponcha ovoz, ruscha subtitr (o'zi yoqiladi). Rasmiy kanalda bepul faqat dastlabki qismlar bor",
    added: "2026-12-13",
    episodes: eps([["1-qism", "LZXMo7xMNRs"], ["2-qism", "YuObbWJKdJo"], ["3-qism", "ZQ7DfPNDSJU"]])
  },
  {
    id: "kaiju-girl-caramelise", sub: true, cc: "ru",
    title: "Kaydzu qiz Karamel",
    alt: "Девушка-кайдзю Карамелизе",
    orig: "KAIJU GIRL CARAMELISE (Otome Kaijuu Caramelise)",
    type: "anime", format: "Serial",
    year: 2026, season: "yoz", status: "finished", total: 12,
    age: "12+", lang: "Yaponcha, rus subtitrli", studio: "LIDENFILMS",
    genres: ["Komediya", "Romantika", "Maktab"],
    desc: "Kuroe Akaishi oddiy maktab hayotini xohlaydi, lekin uning noyob «kasalligi» bor: hayajonlansa, ulkan kaydzu-maxluqqa aylanib qoladi. Ish yana chigallashadi — u sinfning eng mashhur yigiti Arata Minamiga oshiq bo'lib qoladi.",
    note: "Yaponcha ovoz, ruscha subtitr (o'zi yoqiladi). Rasmiy kanalda bepul faqat 1-qism",
    added: "2026-12-13",
    episodes: eps([["1-qism", "GYezZx5dVVc"]])
  },
  {
    id: "adventurer-29", sub: true, cc: "ru",
    title: "29 yoshli sarguzashtchining kundalik hayoti",
    alt: "Будни 29-летнего искателя приключений",
    orig: "An Adventurer's Daily Grind at Age 29 (29-sai Dokushin Chuuken Boukensha no Nichijou)",
    type: "anime", format: "Serial",
    year: 2026, season: "qish", status: "finished", total: 12,
    age: "12+", lang: "Yaponcha, rus subtitrli", studio: "HORNETS",
    genres: ["Sarguzasht", "Fantastika", "Kundalik hayot"],
    desc: "Bolaligi xarobalarda o'tgan Xadjime endi Komay qishlog'ida osoyishta yashaydigan 29 yoshli sarguzashtchi. Bir kuni zindonda u ota-onasi tashlab ketgan Lirui ismli qizchani qutqaradi va uni o'z uyiga olib keladi. Ota va qizning iliq kundalik hayoti haqida.",
    note: "Yaponcha ovoz, ruscha subtitr (o'zi yoqiladi). Rasmiy kanalda bepul faqat dastlabki qismlar bor",
    added: "2026-12-13",
    episodes: eps([["1-qism", "CKKJl9D1y0w"], ["2-qism", "gbw-VS0S2Ps"], ["3-qism", "ENGgN5QgAJA"]])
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
