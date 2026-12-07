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
    cover: "bakugan-armored-alliance",
    title: ["AnimeFan endi — anime sayti: yangi anime, reyting, izohlar va ro'yxatdan o'tish", "AnimeFan теперь — сайт аниме: новые аниме, рейтинг, комментарии и регистрация"],
    intro: [
      "Saytimiz katta yangilandi! AnimeFan endi to'liq anime saytiga aylandi: hamma anime rasmiy kanallardan, rus tilidagi ovoz bilan. Har bir animeni 1 dan 10 gacha baholash, izoh qoldirish va ro'yxatdan o'tib, sevimlilaringizni istalgan qurilmada saqlash mumkin.",
      "Наш сайт сильно обновился! AnimeFan теперь полностью стал сайтом аниме: всё аниме — с официальных каналов, с русской озвучкой. Каждое аниме можно оценить от 1 до 10, оставить комментарий, а после регистрации — хранить избранное на любом устройстве."
    ],
    blocks: [
      {
        h: ["Yangi anime", "Новое аниме"],
        text: ["Butun oila uchun: jangovar pirildoqlar turniri va Bakuganlar sarguzashtlari.", "Для всей семьи: турниры боевых волчков и приключения бакуганов."],
        movies: ["bakugan-armored-alliance", "beyblade-burst"]
      },
      {
        h: ["Eng mashhur anime", "Самые популярные аниме"],
        text: ["Saytdagi barcha anime rus tilida ovozli.", "Все аниме на сайте — с русской озвучкой."],
        movies: ["jujutsu-kaisen", "nagatoro", "dr-stone", "slime"]
      },
      {
        h: ["Ro'yxatdan o'ting", "Зарегистрируйтесь"],
        text: [
          "Saytning tepasidagi «Kirish» tugmasini bosing — Google yoki email orqali bir daqiqada ro'yxatdan o'tasiz. Sevimlilar, ro'yxatlar va ko'rish tarixi akkauntingizda saqlanadi.",
          "Нажмите кнопку «Войти» вверху сайта — регистрация через Google или email занимает минуту. Избранное, списки и история просмотров сохранятся в вашем аккаунте."
        ]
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
      "Anime — bu faqat bolalar multfilmi emas. Unda jangari, komediya, drama va ilmiy-fantastika — hamma narsa bor. Agar animeni endi kashf qilayotgan bo'lsangiz, shu ro'yxatdan boshlang: hammasini saytimizda rus tilida bepul ko'rish mumkin.",
      "Аниме — это не только мультфильмы для детей. Здесь есть боевики, комедии, драмы и научная фантастика. Если вы только открываете для себя аниме, начните с этого списка — всё можно бесплатно посмотреть на нашем сайте с русской озвучкой."
    ],
    blocks: [
      {
        h: ["Jangari va sarguzasht", "Экшен и приключения"],
        text: ["Hayajonli janglar va kuchli qahramonlarni yoqtirsangiz.", "Если любите захватывающие битвы и сильных героев."],
        movies: ["jujutsu-kaisen", "dr-stone"]
      },
      {
        h: ["Kulgili va yengil", "Смешное и лёгкое"],
        text: ["Kayfiyatni ko'taradigan komediyalar.", "Комедии для хорошего настроения."],
        movies: ["konosuba", "slime", "hamefura", "nagatoro"]
      },
      {
        h: ["Butun oila bilan", "Для всей семьи"],
        text: ["Bolalar bilan birga ko'rish mumkin bo'lgan anime: turnirlar, jangovar pirildoqlar va Bakuganlar.", "Аниме, которое можно смотреть вместе с детьми: турниры, боевые волчки и бакуганы."],
        movies: ["beyblade-burst", "bakugan-armored-alliance"]
      },
      {
        h: ["Chuqurroq narsa izlayotganlarga", "Для тех, кто ищет что-то глубже"],
        text: [
          "Psixologik hikoya. Eslatma: ba'zi animelarning rasmiy kanalda hozircha faqat 1-qismi bor.",
          "Психологическая история. Обратите внимание: у некоторых аниме на официальном канале пока выложена только 1 серия."
        ],
        movies: ["classroom-of-the-elite"]
      }
    ]
  }
];
