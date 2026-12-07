/*
  MAQOLALAR VA YANGILIKLAR
  ------------------------
  Yangi maqola qo'shish uchun pastdagi namunani nusxalang. Har bir matn ikki tilda yoziladi:
    ["o'zbekcha matn", "русский текст"]
  Ruscha yozilmasa (masalan ["matn"]) — o'zbekchasi ko'rinadi.

  Maydonlar:
    id      lotin harflari va chiziqcha: "eng-yaxshi-anime"
    date    sana: "2026-12-09"
    type    "news" (yangilik) | "review" (sharh / ro'yxat)
    cover   muqova — data.js dagi video id si (o'sha videoning rasmi olinadi)
    title   sarlavha
    intro   kirish matni
    blocks  bo'limlar: { h: sarlavha, text: matn, movies: ["video-id", ...] }
            movies ichidagi videolar rasmi, tavsifi va "Ko'rish" tugmasi bilan chiqadi.
*/
window.ARTICLES = [
  {
    id: "yangilik-2026-12-09",
    date: "2026-12-09",
    type: "news",
    cover: "shum-bola",
    title: ["AnimeFan'ga 89 ta yangi video, reyting va izohlar qo'shildi", "В AnimeFan добавлено 89 новых видео, рейтинг и комментарии"],
    intro: [
      "Saytimiz katta yangilandi! Endi AnimeFan'da 139 ta anime, multfilm va kino bor. Bundan tashqari, har bir videoni 1 dan 10 gacha baholash va izoh qoldirish mumkin.",
      "Наш сайт сильно обновился! Теперь в AnimeFan 139 аниме, мультфильмов и фильмов. Кроме того, каждое видео можно оценить от 1 до 10 и оставить комментарий."
    ],
    blocks: [
      {
        h: ["Yangi o'zbek filmlari", "Новые узбекские фильмы"],
        text: ["O'zbek kinosining eng sevimli filmlari. Ayrimlarining ruscha varianti ham bor.", "Самые любимые фильмы узбекского кино. У некоторых есть и русская версия."],
        movies: ["shum-bola", "mahallada-duv-duv-gap", "otgan-kunlar", "abdullajon"]
      },
      {
        h: ["Yangi multfilmlar", "Новые мультфильмы"],
        text: ["Eng kichik tomoshabinlar uchun ham, kattaroqlar uchun ham.", "И для самых маленьких, и для детей постарше."],
        movies: ["tri-kota", "tsarevny", "buba", "bek-va-lola"]
      },
      {
        h: ["Yangi anime", "Новое аниме"],
        text: ["«Gundam Unicorn» — barcha 22 qism rus subtitrlari bilan.", "«Гандам Единорог» — все 22 серии с русскими субтитрами."],
        movies: ["gundam-unicorn", "nagatoro", "ancient-magus-bride"]
      },
      {
        h: ["Klassik kinolar", "Классика кино"],
        text: ["«Mosfilm», Gorkiy kinostudiyasi va «Lenfilm» filmlari.", "Фильмы «Мосфильма», Киностудии Горького и «Ленфильма»."],
        movies: ["gostya-iz-budushchego", "kin-dza-dza", "sobachye-serdtse", "starik-hottabych"]
      }
    ]
  },
  {
    id: "anime-boshlovchilar-uchun",
    date: "2026-12-09",
    type: "review",
    cover: "jujutsu-kaisen",
    title: ["Animeni endi boshlayapsizmi? Nimadan boshlash kerak", "Только начинаете смотреть аниме? С чего начать"],
    intro: [
      "Anime — bu faqat bolalar multfilmi emas. Unda jangari, komediya, drama va ilmiy-fantastika — hamma narsa bor. Agar animeni endi kashf qilayotgan bo'lsangiz, shu ro'yxatdan boshlang: hammasini saytimizda rus tilida yoki subtitr bilan bepul ko'rish mumkin.",
      "Аниме — это не только мультфильмы для детей. Здесь есть боевики, комедии, драмы и научная фантастика. Если вы только открываете для себя аниме, начните с этого списка — всё можно бесплатно посмотреть на нашем сайте с русской озвучкой или субтитрами."
    ],
    blocks: [
      {
        h: ["Jangari va sarguzasht", "Экшен и приключения"],
        text: ["Hayajonli janglar va kuchli qahramonlarni yoqtirsangiz.", "Если любите захватывающие битвы и сильных героев."],
        movies: ["jujutsu-kaisen", "dr-stone", "gundam-unicorn"]
      },
      {
        h: ["Kulgili va yengil", "Смешное и лёгкое"],
        text: ["Kayfiyatni ko'taradigan komediyalar.", "Комедии для хорошего настроения."],
        movies: ["konosuba", "slime", "hamefura", "nagatoro"]
      },
      {
        h: ["Butun oila bilan", "Для всей семьи"],
        text: ["Bolalar bilan birga ko'rish mumkin bo'lgan anime.", "Аниме, которое можно смотреть вместе с детьми."],
        movies: ["pokemon-advanced", "how-to-keep-a-mummy", "fena-pirate-princess"]
      },
      {
        h: ["Chuqurroq narsa izlayotganlarga", "Для тех, кто ищет что-то глубже"],
        text: [
          "Psixologik va hissiyotli hikoyalar. Eslatma: ba'zi animelarning faqat 1-qismi bepul ko'rsatiladi.",
          "Психологические и эмоциональные истории. Обратите внимание: у некоторых аниме бесплатно доступна только 1 серия."
        ],
        movies: ["re-zero", "classroom-of-the-elite", "ancient-magus-bride"]
      }
    ]
  },
  {
    id: "ozbek-kinosi-oltin-fondi",
    date: "2026-12-09",
    type: "review",
    cover: "mahallada-duv-duv-gap",
    title: ["O'zbek kinosining oltin fondi: har kim ko'rishi kerak bo'lgan filmlar", "Золотой фонд узбекского кино: фильмы, которые стоит увидеть каждому"],
    intro: [
      "«O'zbekfilm» kinostudiyasi o'nlab yillar davomida xalq sevib ko'radigan filmlarni yaratgan. Ularning ko'pchiligi bugun ham qayta-qayta tomosha qilinadi. Quyida — saytimizda bepul ko'rish mumkin bo'lgan eng mashhur o'zbek filmlari, yillar bo'yicha.",
      "Киностудия «Узбекфильм» десятилетиями создавала фильмы, которые любит весь народ. Многие из них пересматривают и сегодня. Ниже — самые известные узбекские фильмы, которые можно бесплатно посмотреть на нашем сайте, по годам."
    ],
    blocks: [
      {
        h: ["1950–1960-yillar", "1950–1960-е годы"],
        text: ["O'zbek kinosining ilk mashhur komediyalari va dramalari.", "Первые знаменитые комедии и драмы узбекского кино."],
        movies: ["maftuningman", "mahallada-duv-duv-gap", "sen-yetim-emassan", "yor-yor", "nafosat", "toshkent-non-shahri", "otgan-kunlar"]
      },
      {
        h: ["1970–1990-yillar", "1970–1990-е годы"],
        text: ["Melis Abzalov komediyalari va sevimli bolalar filmlari.", "Комедии Мелиса Абзалова и любимые детские фильмы."],
        movies: ["shum-bola", "suyunchi", "kelinlar-qozgoloni", "abdullajon", "meshpolvon"]
      },
      {
        h: ["Yangi o'zbek kinosi", "Новое узбекское кино"],
        text: ["So'nggi yillarda suratga olingan tarixiy va hayotiy filmlar.", "Исторические и жизненные фильмы последних лет."],
        movies: ["ilhaq", "101-reys", "berlin-oqqorgon", "ibrat", "mening-mahallam"]
      }
    ]
  },
  {
    id: "bolalar-uchun-multfilmlar",
    date: "2026-12-09",
    type: "review",
    cover: "masha-i-medved",
    title: ["Bolalar uchun eng yaxshi multfilmlar: yoshiga qarab tanlang", "Лучшие мультфильмы для детей: выбираем по возрасту"],
    intro: [
      "Bolangizga qaysi multfilmni qo'yib berish kerak? Biz saytdagi multfilmlarni yoshga qarab guruhladik. Hammasi bolalar uchun mos va bepul.",
      "Какой мультфильм включить ребёнку? Мы разделили мультфильмы на сайте по возрасту. Все они подходят детям и бесплатны."
    ],
    blocks: [
      {
        h: ["Eng kichiklar uchun (0–3 yosh)", "Для самых маленьких (0–3 года)"],
        text: ["Sodda, rang-barang va tinch multfilmlar.", "Простые, яркие и спокойные мультфильмы."],
        movies: ["malyshariki", "buba", "pororo", "tayo", "oranzhevaya-korova"]
      },
      {
        h: ["3–6 yosh", "3–6 лет"],
        text: ["Kulgili va ibratli hikoyalar.", "Смешные и поучительные истории."],
        movies: ["masha-i-medved", "smeshariki", "fiksiki", "tri-kota", "mi-mi-mishki", "robocar-poli"]
      },
      {
        h: ["O'zbek tilida", "На узбекском языке"],
        text: ["Ona tilidagi multfilmlar bola nutqini rivojlantirish uchun ham foydali.", "Мультфильмы на родном языке полезны и для развития речи ребёнка."],
        movies: ["pomidor-doppi", "bek-va-lola", "onajon-ertaklari", "yashil-makon", "uzbek-multfilmlari"]
      },
      {
        h: ["6 yoshdan kattalar uchun", "Старше 6 лет"],
        text: ["Sarguzashtlar va sehrli olamlar.", "Приключения и волшебные миры."],
        movies: ["skazochny-patrul", "miraculous", "tri-bogatyrya", "ivan-tsarevich"]
      }
    ]
  },
  {
    id: "sovet-komediyalari",
    date: "2026-12-09",
    type: "review",
    cover: "brilliantovaya-ruka",
    title: ["Eng kulgili sovet komediyalari: Gayday, Ryazanov va Daneliya", "Самые смешные советские комедии: Гайдай, Рязанов и Данелия"],
    intro: [
      "Bu filmlar ellik yildan ortiq tomoshabinlarni kuldirib keladi, ulardagi iboralar esa xalq tiliga ko'chib o'tgan. Uchta buyuk rejissyorning eng yaxshi komediyalarini bitta ro'yxatga yig'dik — hammasi yuqori sifatda.",
      "Эти фильмы смешат зрителей больше полувека, а их фразы давно ушли в народ. Мы собрали в один список лучшие комедии трёх великих режиссёров — все в высоком качестве."
    ],
    blocks: [
      {
        h: ["Leonid Gayday", "Леонид Гайдай"],
        text: ["Tez sur'atli, eksentrik komediya ustasi.", "Мастер стремительной эксцентрической комедии."],
        movies: ["operaciya-y", "kavkazskaya-plennica", "brilliantovaya-ruka", "dvenadtsat-stulyev", "ivan-vasilevich", "ne-mozhet-byt", "sportloto-82"]
      },
      {
        h: ["Eldar Ryazanov", "Эльдар Рязанов"],
        text: ["Kulgi va iliq lirika uyg'unligi.", "Сочетание смеха и тёплой лирики."],
        movies: ["gusarskaya-ballada", "beregis-avtomobilya", "ironiya-sudby", "sluzhebny-roman", "garazh", "vokzal-dlya-dvoih"]
      },
      {
        h: ["Georgiy Daneliya", "Георгий Данелия"],
        text: ["Hazil ortida yashiringan mungli haqiqat.", "Грустная правда, спрятанная за юмором."],
        movies: ["ya-shagayu-po-moskve", "ne-goryuy", "afonya", "mimino", "osenniy-marafon", "kin-dza-dza"]
      }
    ]
  }
];
