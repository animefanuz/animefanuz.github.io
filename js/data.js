/*
  VIDEOLAR RO'YXATI
  ------------------
  Yangi video qo'shish uchun pastdagi ro'yxatga yangi blok qo'shing.
  Bloklar orasiga vergul ( , ) qo'yishni unutmang.

  type:     "anime" | "multfilm" | "kino"
  youtube:  YouTube havolasi, masalan "https://www.youtube.com/watch?v=XXXXXXXXXXX"
            (faqat RASMIY kanallardagi videolarni qo'ying)
  episodes: ko'p qismli anime/serial uchun — har bir qism alohida:
            episodes: [
              { title: "1-qism", youtube: "https://youtu.be/..." },
              { title: "2-qism", youtube: "https://youtu.be/..." }
            ]
  hls:      o'z videongiz bo'lsa — .m3u8 manzil (144p..1080p, encode.ps1 bilan tayyorlanadi)
  poster:   rasm manzili. YouTube videolarda shart emas — rasm avtomatik olinadi.
  featured: true — bosh sahifaning katta bannerida chiqadi.

  NAMUNA (nusxalab, qiymatlarini o'zgartiring):

  {
    id: "anime-nomi",
    title: "Anime nomi",
    type: "anime",
    year: 2024,
    duration: "12 qism",
    genres: ["Sarguzasht", "Fantastika"],
    desc: "Qisqacha tavsif.",
    featured: true,
    episodes: [
      { title: "1-qism", youtube: "https://www.youtube.com/watch?v=XXXXXXXXXXX" },
      { title: "2-qism", youtube: "https://www.youtube.com/watch?v=XXXXXXXXXXX" }
    ]
  },

  DIQQAT: faqat huquqi sizda bo'lgan yoki rasmiy kanallardagi videolarni qo'ying.
*/

window.MOVIES = [
  // videolaringizni shu yerga qo'shing
];
