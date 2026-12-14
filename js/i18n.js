/*
  SAYT TILLARI: o'zbekcha (uz) va ruscha (ru)
  Yangi matn qo'shish: DICT ichiga kalit va ikkala tildagi tarjimani yozing.
*/
(function () {
  const DICT = {
    // Menyu va umumiy
    "nav.home": ["Bosh sahifa", "Главная"],
    "nav.catalog": ["Katalog", "Каталог"],
    "nav.anime": ["Anime", "Аниме"],
    "nav.multfilm": ["Multfilmlar", "Мультфильмы"],
    "nav.kino": ["Kinolar", "Фильмы"],
    "nav.genres": ["Janrlar", "Жанры"],
    "nav.random": ["Tasodifiy", "Случайное"],
    "nav.mylist": ["Mening ro'yxatim", "Мой список"],
    "nav.settings": ["Sozlamalar", "Настройки"],
    "search.ph": ["Nomi, janri, studiyasi...", "Название, жанр, студия..."],
    "search.all": ["Barcha natijalar", "Все результаты"],
    "search.none": ["Hech narsa topilmadi", "Ничего не найдено"],
    "donate.btn": ["Qo'llab-quvvatlash", "Поддержать"],
    "donate.title": ["AnimeFan'ni qo'llab-quvvatlang", "Поддержите AnimeFan"],
    "donate.text": ["Sayt hamma uchun bepul. Agar sizga yoqqan bo'lsa, istalgan miqdorda yordam berishingiz mumkin — bu saytni rivojlantirishga sarflanadi. Rahmat!", "Сайт бесплатный для всех. Если он вам нравится, вы можете помочь любой суммой — она пойдёт на развитие сайта. Спасибо!"],
    "donate.card": ["Karta raqami", "Номер карты"],
    "donate.copy": ["Nusxalash", "Копировать"],
    "donate.copied": ["Nusxalandi ✓", "Скопировано ✓"],
    "donate.pay": ["To'lash", "Оплатить"],
    "donate.box.title": ["Sayt sizga yoqdimi?", "Вам нравится сайт?"],
    "donate.box.text": ["AnimeFan bepul — loyihani qo'llab-quvvatlab, yangi videolar qo'shilishiga yordam bering.", "AnimeFan бесплатный — поддержите проект, чтобы появлялось больше видео."],
    "donate.setup": ["<b>Hali sozlanmagan.</b> <code>js/config.js</code> faylida Payme / Click havolangizni yoki karta raqamingizni yozing. Bu eslatma faqat sizning kompyuteringizda ko'rinadi.", "<b>Ещё не настроено.</b> Укажите ссылку Payme / Click или номер карты в файле <code>js/config.js</code>. Эта подсказка видна только на вашем компьютере."],
    "footer.rights": ["Videolar mualliflik huquqi egalariga tegishli.", "Видео принадлежат правообладателям."],
    "footer.donate": ["❤ Saytni qo'llab-quvvatlash", "❤ Поддержать сайт"],
    "close": ["Yopish", "Закрыть"],

    // Turlar
    "type.anime": ["Anime", "Аниме"],
    "type.multfilm": ["Multfilm", "Мультфильм"],
    "type.kino": ["Kino", "Фильм"],
    "types.anime": ["Anime", "Аниме"],
    "types.multfilm": ["Multfilmlar", "Мультфильмы"],
    "types.kino": ["Kinolar", "Фильмы"],
    "format.Serial": ["Serial", "Сериал"],
    "format.Film": ["Film", "Фильм"],
    "season.qish": ["Qish", "Зима"],
    "season.bahor": ["Bahor", "Весна"],
    "season.yoz": ["Yoz", "Лето"],
    "season.kuz": ["Kuz", "Осень"],
    "status.ongoing": ["Davom etmoqda", "Онгоинг"],
    "status.finished": ["Tugagan", "Завершён"],

    // Bosh sahifa
    "home.welcome": ["AnimeFan'ga xush kelibsiz!", "Добро пожаловать в AnimeFan!"],
    "home.welcome.text": ["Bu yerda anime, multfilm va kinolarni bepul tomosha qilasiz. Videolar tez orada qo'shiladi — kuzatib boring!", "Здесь можно бесплатно смотреть аниме, мультфильмы и фильмы. Скоро появятся новые видео — следите за обновлениями!"],
    "home.continue": ["Davom ettirish", "Продолжить просмотр"],
    "home.new": ["Yangi multfilm va kinolar", "Новые мультфильмы и фильмы"],
    "home.anime": ["Anime — rus tilida", "Аниме с русской озвучкой"],
    "home.animeEps": ["Barcha anime qismlari", "Все серии аниме"],
    "nav.test": ["Test", "Тест"],
    // Ruscha subtitrli anime (yaponcha ovoz) — alohida bo'lim #/subtitr
    "nav.sub": ["Subtitrli", "С субтитрами"],
    "home.sub": ["Anime — ruscha subtitr bilan", "Аниме с русскими субтитрами"],
    "home.sub.sub": ["Yaponcha asl ovoz, pastida ruscha yozuv (subtitr). Faqat rasmiy kanallardan: Crunchyroll va Gundam.", "Оригинальная японская озвучка с русскими субтитрами. Только с официальных каналов: Crunchyroll и Gundam."],
    "sub.title": ["Ruscha subtitrli anime", "Аниме с русскими субтитрами"],
    "sub.link": ["Yaponcha ovozli, ruscha subtitrli anime — alohida bo'limda", "Аниме с японской озвучкой и русскими субтитрами — в отдельном разделе"],
    "sub.tag": ["Yaponcha ovoz, ruscha subtitr", "Японская озвучка, русские субтитры"],
    "quiz.title": ["Qaysi anime sizga mos?", "Какое аниме вам подходит?"],
    "quiz.ctaTitle": ["Qaysi anime sizga mos?", "Какое аниме вам подходит?"],
    "quiz.ctaText": ["5 ta savol — 30 soniya. Kayfiyatingizga mos animeni topamiz!", "5 вопросов — 30 секунд. Подберём аниме под ваше настроение!"],
    "quiz.start": ["Testni boshlash", "Пройти тест"],
    "quiz.back": ["Orqaga", "Назад"],
    "quiz.done": ["Natija", "Результат"],
    "quiz.yours": ["Sizga eng mos anime:", "Вам больше всего подходит:"],
    "quiz.also": ["Bular ham yoqishi mumkin", "Вам также может понравиться"],
    "quiz.none": ["Afsuski, javoblaringizga mos anime topilmadi. Boshqa javoblar bilan qayta urinib ko'ring.", "К сожалению, подходящее аниме не нашлось. Попробуйте другие ответы."],
    "quiz.share": ["Do'stlarga ulashish", "Поделиться с друзьями"],
    "quiz.again": ["Qayta topshirish", "Пройти заново"],
    "quiz.shareText": ["🎯 Menga mos anime — «{t}»! Senga qaysi anime mos? Testdan o'tib ko'r:", "🎯 Мне подходит аниме «{t}»! А тебе какое? Пройди тест:"],
    "app.link": ["📲 Ilova", "📲 Приложение"],
    "faq.title": ["Ko'p beriladigan savollar", "Частые вопросы"],
    "faq.sub": ["Saytdagi animelar anime egalarining rasmiy YouTube kanallaridan olinadi. Quyida tomoshabinlar eng ko'p beradigan savollarga javoblar.", "Аниме на сайте берутся с официальных YouTube-каналов правообладателей. Ниже — ответы на самые частые вопросы зрителей."],
    "faq.all": ["Barcha savollar va javoblar", "Все вопросы и ответы"],
    "faq.link": ["❓ Savollar", "❓ Вопросы"],
    "faq.why": ["Nega faqat {n} ta qism bor? (jami {total} ta)", "Почему только {n} сер. из {total}?"],
    "app.title": ["AnimeFan ilovasi", "Приложение AnimeFan"],
    "app.sub": ["Bepul. Google Play va App Store kerak emas — to'g'ridan-to'g'ri brauzerdan o'rnatiladi.", "Бесплатно. Google Play и App Store не нужны — устанавливается прямо из браузера."],
    "app.install": ["O'rnatish", "Установить"],
    "app.installed": ["Ilova o'rnatildi! Telefon ekranidagi AnimeFan belgisini bosing", "Приложение установлено! Нажмите на значок AnimeFan на экране"],
    "app.already": ["Ilova o'rnatilgan — siz hozir uning ichidasiz.", "Приложение установлено — вы сейчас в нём."],
    "app.bannerTitle": ["AnimeFan ilovasini o'rnating", "Установите приложение AnimeFan"],
    "app.bannerText": ["Bepul, Google Play kerak emas. Telefoningiz ekranida AnimeFan belgisi paydo bo'ladi.", "Бесплатно, без Google Play. На экране телефона появится значок AnimeFan."],
    "app.perk1": ["Telefon ekranida o'z belgisi bo'ladi — bir bosishda ochiladi", "Свой значок на экране телефона — открывается в одно касание"],
    "app.perk2": ["To'liq ekranda, brauzer panellarisiz ochiladi", "Открывается на весь экран, без панелей браузера"],
    "app.perk3": ["Yangilanishlar o'zi keladi — qayta yuklab olish shart emas", "Обновления приходят сами — ничего не нужно скачивать заново"],
    "app.android": ["Android telefon (Chrome)", "Android (Chrome)"],
    "app.androidSteps": [
      "<li>Saytni <b>Chrome</b> brauzerida oching: animefanuz.github.io</li><li>Yuqoridagi <b>«O'rnatish»</b> tugmasini bosing. Tugma ishlamasa — o'ng yuqoridagi <b>⋮</b> menyusidan <b>«Ilovani o'rnatish»</b> yoki <b>«Bosh ekranga qo'shish»</b> ni tanlang</li><li><b>«O'rnatish»</b> ni tasdiqlang — ekranda AnimeFan belgisi paydo bo'ladi</li>",
      "<li>Откройте сайт в браузере <b>Chrome</b>: animefanuz.github.io</li><li>Нажмите кнопку <b>«Установить»</b> выше. Если не сработает — в меню <b>⋮</b> справа вверху выберите <b>«Установить приложение»</b> или <b>«Добавить на главный экран»</b></li><li>Подтвердите <b>«Установить»</b> — на экране появится значок AnimeFan</li>"
    ],
    "app.ios": ["iPhone / iPad (Safari)", "iPhone / iPad (Safari)"],
    "app.iosSteps": [
      "<li>Saytni <b>Safari</b> brauzerida oching: animefanuz.github.io</li><li>Pastdagi <b>«Ulashish»</b> tugmasini bosing (kvadrat va yuqoriga strelka ⬆️)</li><li>Ro'yxatdan <b>«Bosh ekranga»</b> (На экран «Домой») ni tanlang va <b>«Qo'shish»</b> ni bosing</li>",
      "<li>Откройте сайт в <b>Safari</b>: animefanuz.github.io</li><li>Нажмите кнопку <b>«Поделиться»</b> внизу (квадрат со стрелкой ⬆️)</li><li>Выберите <b>«На экран «Домой»»</b> и нажмите <b>«Добавить»</b></li>"
    ],
    "app.pc": ["Kompyuter (Chrome yoki Edge)", "Компьютер (Chrome или Edge)"],
    "app.pcSteps": [
      "<li>Saytni <b>Chrome</b> yoki <b>Edge</b>da oching</li><li>Yuqoridagi <b>«O'rnatish»</b> tugmasini yoki manzil satrining o'ng tomonidagi o'rnatish belgisini bosing</li><li>AnimeFan alohida oynada ochiladi, ish stolida belgisi paydo bo'ladi</li>",
      "<li>Откройте сайт в <b>Chrome</b> или <b>Edge</b></li><li>Нажмите кнопку <b>«Установить»</b> выше или значок установки справа в адресной строке</li><li>AnimeFan откроется в отдельном окне, а на рабочем столе появится значок</li>"
    ],
    "app.note": ["Ilova — bu saytning o'zi, shuning uchun u xavfsiz va hech qanday ruxsat so'ramaydi. Olib tashlash uchun belgini bosib turing va «O'chirish» ni tanlang.", "Приложение — это сам сайт, поэтому оно безопасно и не просит никаких разрешений. Чтобы удалить, зажмите значок и выберите «Удалить»."],
    "acc.login": ["Kirish", "Войти"],
    "acc.register": ["Ro'yxatdan o'tish", "Регистрация"],
    "acc.title": ["Akkaunt", "Аккаунт"],
    "acc.loginTitle": ["AnimeFan'ga kirish", "Вход в AnimeFan"],
    "acc.registerTitle": ["AnimeFan'da ro'yxatdan o'tish", "Регистрация в AnimeFan"],
    "acc.perk1": ["Sevimlilar va ro'yxatlaringiz har qanday qurilmada saqlanadi", "Избранное и списки сохраняются на любом устройстве"],
    "acc.perk2": ["Ko'rish tarixingiz yo'qolmaydi", "История просмотров не потеряется"],
    "acc.perk3": ["Izohlarda ismingiz o'zi chiqadi", "Ваше имя само подставится в комментарии"],
    "acc.google": ["Google orqali kirish", "Войти через Google"],
    "acc.or": ["yoki email bilan", "или по email"],
    "acc.name": ["Ismingiz", "Ваше имя"],
    "acc.email": ["Email", "Email"],
    "acc.password": ["Parol (kamida 6 ta belgi)", "Пароль (минимум 6 символов)"],
    "acc.forgot": ["Parolni unutdingizmi?", "Забыли пароль?"],
    "acc.resetSent": ["Parolni tiklash havolasi emailingizga yuborildi.", "Ссылка для сброса пароля отправлена на ваш email."],
    "acc.logout": ["Chiqish", "Выйти"],
    "acc.synced": ["Sevimlilar, ro'yxatlar va ko'rish tarixi akkauntingizda saqlanyapti.", "Избранное, списки и история просмотров сохраняются в вашем аккаунте."],
    "acc.welcome": ["Xush kelibsiz!", "Добро пожаловать!"],
    "acc.bye": ["Akkauntdan chiqdingiz", "Вы вышли из аккаунта"],
    "acc.disabled": ["Ro'yxatdan o'tish hozircha yoqilmagan.", "Регистрация пока не включена."],
    "acc.err.name": ["Ismingizni yozing (kamida 2 ta harf)", "Введите имя (минимум 2 буквы)"],
    "acc.err.email": ["Email noto'g'ri yozilgan", "Неверный email"],
    "acc.err.exists": ["Bu email bilan akkaunt bor. «Kirish» bo'limidan kiring", "Аккаунт с этим email уже есть. Войдите во вкладке «Войти»"],
    "acc.err.weak": ["Parol kamida 6 ta belgidan iborat bo'lsin", "Пароль должен быть не короче 6 символов"],
    "acc.err.wrong": ["Email yoki parol noto'g'ri", "Неверный email или пароль"],
    "acc.err.many": ["Juda ko'p urinish. Birozdan keyin qayta urinib ko'ring", "Слишком много попыток. Попробуйте позже"],
    "acc.err.closed": ["Oyna yopildi. Qayta urinib ko'ring", "Окно закрыто. Попробуйте ещё раз"],
    "acc.err.popup": ["Brauzer oynani to'sib qo'ydi. Qalqib chiquvchi oynalarga ruxsat bering", "Браузер заблокировал окно. Разрешите всплывающие окна"],
    "acc.err.net": ["Internet bilan aloqa yo'q", "Нет соединения с интернетом"],
    "acc.err.off": ["Bu kirish usuli hali yoqilmagan", "Этот способ входа ещё не включён"],
    "acc.err.other": ["Xatolik yuz berdi. Qayta urinib ko'ring", "Произошла ошибка. Попробуйте ещё раз"],
    "home.animeArts": ["Anime haqida maqolalar", "Статьи об аниме"],
    "home.popularAnime": ["Eng ko'p ko'rilgan anime", "Самые популярные аниме"],
    "home.others": ["Multfilm va kinolar ham bor", "А ещё мультфильмы и фильмы"],
    "home.anime.sub": ["Faqat rasmiy kanallardan, rus tilidagi ovoz bilan. Yangi anime chiqishi bilan shu yerga qo'shiladi.", "Только с официальных каналов, с русской озвучкой. Новые аниме появляются здесь сразу после выхода."],
    "home.uzbek": ["O'zbek tilida", "На узбекском"],
    "home.genres": ["Janrlar", "Жанры"],
    "home.all": ["Barchasi →", "Все →"],
    "watch.btn": ["Tomosha qilish", "Смотреть"],
    "eps": ["qism", "сер."],
    "eps.of": ["{n} qism", "{n} сер."],
    "film": ["Film", "Фильм"],

    // Katalog
    "cat.title": ["Katalog", "Каталог"],
    "cat.search": ["Qidiruv: “{q}”", "Поиск: «{q}»"],
    "cat.count": ["{n} ta", "{n}"],
    "cat.filters": ["Filtrlar", "Фильтры"],
    "cat.clear": ["Tozalash", "Сбросить"],
    "cat.query": ["Qidiruv", "Поиск"],
    "cat.type": ["Turi", "Тип"],
    "cat.genres": ["Janrlar", "Жанры"],
    "cat.genres.hint": ["bir nechtasini tanlash mumkin", "можно выбрать несколько"],
    "cat.year": ["Yili", "Год"],
    "cat.season": ["Fasli", "Сезон года"],
    "cat.status": ["Holati", "Статус"],
    "cat.format": ["Format", "Формат"],
    "cat.age": ["Yosh chegarasi", "Возрастной рейтинг"],
    "cat.age.hint": ["shu yoshgacha", "не старше"],
    "cat.lang": ["Tili", "Язык"],
    "cat.all": ["Hammasi", "Все"],
    "cat.empty": ["Bu filtrlar bo'yicha hech narsa topilmadi.", "По этим фильтрам ничего не найдено."],
    "cat.reset": ["Filtrlarni tozalash", "Сбросить фильтры"],
    "sort.new": ["Yangi qo'shilganlar", "Сначала новые"],
    "sort.year": ["Yili: yangidan eskiga", "Год: сначала новые"],
    "sort.old": ["Yili: eskidan yangiga", "Год: сначала старые"],
    "sort.az": ["Nomi: A–Z", "Название: А–Я"],
    "menu.years": ["Yillar", "Годы"],
    "menu.decade": ["{d}-yillar", "{d}-е"],
    "menu.seasons": ["Fasllar", "Сезоны года"],
    "menu.types": ["Turlar", "Типы"],
    "menu.status": ["Holati", "Статус"],

    // Ro'yxatlar
    "list.title": ["Mening ro'yxatim", "Мой список"],
    "list.fav": ["♥ Sevimlilar", "♥ Избранное"],
    "list.history": ["🕘 Tarix", "🕘 История"],
    "list.watching": ["Ko'ryapman", "Смотрю"],
    "list.planned": ["Rejada", "Запланировано"],
    "list.completed": ["Ko'rib bo'ldim", "Просмотрено"],
    "list.dropped": ["Tashlab ketdim", "Брошено"],
    "list.empty": ["Bu ro'yxat hozircha bo'sh. Video sahifasida <b>“Ro'yxatga qo'shish”</b> tugmasini bosing.<br><small>Ro'yxat shu brauzerda saqlanadi.</small>", "Список пока пуст. Нажмите <b>«Добавить в список»</b> на странице видео.<br><small>Список хранится в этом браузере.</small>"],
    "list.history.empty": ["Hali hech narsa ko'rilmagan.", "Вы ещё ничего не смотрели."],
    "list.history.clear": ["Tarixni tozalash", "Очистить историю"],
    "list.add": ["+ Ro'yxatga qo'shish", "+ Добавить в список"],
    "list.remove": ["Ro'yxatdan olib tashlash", "Убрать из списка"],
    "list.added": ["“{l}” ro'yxatiga qo'shildi", "Добавлено в «{l}»"],
    "list.removed": ["Ro'yxatdan olib tashlandi", "Убрано из списка"],
    "fav.add": ["Sevimlilarga qo'shish", "В избранное"],
    "fav.added": ["Sevimlilarga qo'shildi ♥", "Добавлено в избранное ♥"],
    "fav.removed": ["Sevimlilardan olib tashlandi", "Убрано из избранного"],
    "ago.now": ["hozirgina", "только что"],
    "ago.min": ["{n} daqiqa oldin", "{n} мин. назад"],
    "ago.hour": ["{n} soat oldin", "{n} ч. назад"],
    "ago.day": ["{n} kun oldin", "{n} дн. назад"],

    // Video sahifasi
    "w.notfound": ["Video topilmadi.", "Видео не найдено."],
    "w.episodes": ["Qismlar", "Серии"],
    "w.prev": ["◀ Oldingi qism", "◀ Предыдущая"],
    "w.next": ["Keyingi qism ▶", "Следующая ▶"],
    "w.nextSoon": ["Keyingi qism ochilmoqda...", "Открываем следующую серию..."],
    "w.share": ["Ulashish", "Поделиться"],
    "w.copyLink": ["Havola nusxalandi", "Ссылка скопирована"],
    "w.similar": ["O'xshashlari", "Похожее"],
    "w.type": ["Turi", "Тип"],
    "w.year": ["Yili", "Год"],
    "w.status": ["Holati", "Статус"],
    "w.eps": ["Qismlar", "Эпизоды"],
    "w.eps.total": ["{n} ta", "{n}"],
    "w.eps.site": ["saytda {n} ta", "на сайте {n}"],
    "w.eps.film": ["{n} qismli film", "фильм из {n} частей"],
    "w.genres": ["Janrlar", "Жанры"],
    "w.age": ["Yosh chegarasi", "Возраст"],
    "w.lang": ["Tili", "Язык"],
    "w.studio": ["Studiya", "Студия"],
    "w.alt": ["Boshqa nomi", "Другое название"],

    // Sozlamalar
    "set.title": ["Sozlamalar", "Настройки"],
    "set.lang": ["Sayt tili", "Язык сайта"],
    "set.theme": ["Mavzu", "Тема"],
    "set.theme.dark": ["🌙 Tungi", "🌙 Тёмная"],
    "set.theme.light": ["☀️ Kunduzgi", "☀️ Светлая"],
    "set.kids": ["Bolalar rejimi", "Детский режим"],
    "set.kids.hint": ["16+ va 18+ videolarni yashiradi", "Скрывает видео 16+ и 18+"],
    "set.autonext": ["Keyingi qismni avtomatik ochish", "Автопереход к следующей серии"],
    "set.autonext.hint": ["Qism tugagach, keyingisi o'zi boshlanadi", "После окончания серии включается следующая"],
    "set.skipop": ["Openingni avtomatik o'tkazish", "Автоматически пропускать опенинг"],
    "set.skipop.hint": ["Tugmani bosmasangiz ham opening o'zi o'tib ketadi", "Опенинг пропускается сам, без нажатия кнопки"],
    "set.cards": ["Kartochkalar o'lchami", "Размер карточек"],
    "set.cards.big": ["Katta", "Крупные"],
    "set.cards.small": ["Kichik", "Мелкие"],
    "set.data": ["Ma'lumotlar", "Данные"],
    "set.clearHistory": ["Ko'rish tarixini tozalash", "Очистить историю просмотров"],
    "set.cleared": ["Tarix tozalandi", "История очищена"],
    "set.on": ["Yoqilgan", "Вкл."],
    "set.off": ["O'chirilgan", "Выкл."],
    "top": ["Tepaga", "Наверх"],

    // Reyting
    "r.title": ["Baholang:", "Оцените:"],
    "r.votes": ["{n} ta baho", "оценок: {n}"],
    "r.none": ["Hali baho yo'q — birinchi bo'ling!", "Оценок пока нет — будьте первым!"],
    "r.mine": ["Sizning bahoingiz: {n} / 10", "Ваша оценка: {n} / 10"],
    "r.thanks": ["Rahmat! Bahoingiz saqlandi", "Спасибо! Ваша оценка сохранена"],

    // Izohlar
    "c.title": ["Izohlar", "Комментарии"],
    "c.name": ["Ismingiz", "Ваше имя"],
    "c.ph": ["Fikringizni yozing...", "Напишите ваше мнение..."],
    "c.spoiler": ["Spoyler bor", "Есть спойлер"],
    "c.send": ["Yuborish", "Отправить"],
    "c.empty": ["Hali izoh yo'q. Birinchi bo'lib yozing!", "Комментариев пока нет. Напишите первым!"],
    "c.loading": ["Yuklanmoqda...", "Загрузка..."],
    "c.error": ["Izohlarni yuklab bo'lmadi.", "Не удалось загрузить комментарии."],
    "c.sendError": ["Saqlab bo'lmadi. Keyinroq urinib ko'ring", "Не удалось сохранить. Попробуйте позже"],
    "c.sent": ["Izohingiz qo'shildi", "Комментарий добавлен"],
    "c.short": ["Izoh juda qisqa", "Комментарий слишком короткий"],
    "c.noLinks": ["Izohda havola bo'lishi mumkin emas", "Ссылки в комментариях запрещены"],
    "c.wait": ["Biroz kuting: {n} soniyadan keyin yana yozishingiz mumkin", "Подождите: снова написать можно через {n} с"],
    "c.showSpoiler": ["Spoyler — ko'rish uchun bosing", "Спойлер — нажмите, чтобы показать"],
    "c.delete": ["O'chirish", "Удалить"],
    "c.deleted": ["Izoh o'chirildi", "Комментарий удалён"],
    "c.confirmDelete": ["Izohni o'chirasizmi?", "Удалить комментарий?"],
    "c.local": ["(Hozircha izohlar faqat shu brauzerda saqlanadi.)", "(Пока комментарии сохраняются только в этом браузере.)"],
    "c.guest": ["Mehmon", "Гость"],
    "c.ep": ["{n}-qism", "{n} серия"],
    "c.rules": ["Hurmat bilan yozing. Haqorat, reklama va havolalar o'chiriladi.", "Пишите уважительно. Оскорбления, реклама и ссылки удаляются."],
    "c.more": ["Yana ko'rsatish", "Показать ещё"],

    // Statistika
    "w.views": ["Ko'rishlar", "Просмотры"],
    "home.popular": ["Eng ko'p ko'rilganlar", "Самое популярное"],
    "st.title": ["Sayt statistikasi", "Статистика сайта"],
    "st.today": ["Bugun tashrif buyurganlar", "Посетителей сегодня"],
    "st.todayViews": ["Bugun ochilgan sahifalar", "Просмотров страниц сегодня"],
    "st.week": ["7 kunda tashrif buyurganlar", "Посетителей за 7 дней"],
    "st.month": ["30 kunda tashrif buyurganlar", "Посетителей за 30 дней"],
    "st.monthViews": ["30 kunda ochilgan sahifalar", "Просмотров страниц за 30 дней"],
    "st.chart": ["Kunlik tashrif buyuruvchilar — oxirgi 30 kun", "Посетители по дням — последние 30 дней"],
    "st.top": ["Eng ko'p ko'rilgan videolar", "Самые просматриваемые видео"],
    "st.table": ["Jadval ko'rinishida", "Показать таблицей"],
    "st.date": ["Sana", "Дата"],
    "st.visitors": ["Tashrif buyuruvchilar", "Посетители"],
    "st.pages": ["Ochilgan sahifalar", "Просмотры страниц"],
    "st.views": ["{n} ko'rish", "{n} просм."],
    "st.tip": ["{d}: {v} tashrif, {p} sahifa", "{d}: {v} посет., {p} стр."],
    "st.note": ["Tashrif buyuruvchi — bir qurilmadan kun davomida birinchi kirish. Sana Toshkent vaqti bo'yicha.", "Посетитель — первый за день вход с одного устройства. Даты по ташкентскому времени."],
    "st.off": ["Statistika hozircha mavjud emas.", "Статистика пока недоступна."],
    "st.setup": ["Statistika ishlashi uchun Firebase'ni ulang: README.md → «Izohlar, reyting va statistika».", "Чтобы статистика заработала, подключите Firebase: README.md → «Izohlar, reyting va statistika»."],
    "st.error": ["Statistikani yuklab bo'lmadi.", "Не удалось загрузить статистику."],
    "st.empty": ["Hali ma'lumot yo'q — birinchi tashrif buyuruvchilarni kutyapmiz.", "Данных пока нет — ждём первых посетителей."],

    // Maqolalar
    "nav.articles": ["Maqolalar", "Статьи"],
    "art.title": ["Maqolalar va yangiliklar", "Статьи и новости"],
    "art.news": ["Yangilik", "Новость"],
    "art.review": ["Sharh", "Обзор"],
    "art.read": ["O'qish →", "Читать →"],
    "art.back": ["← Barcha maqolalar", "← Все статьи"],
    "art.watch": ["Ko'rish", "Смотреть"],
    "art.notfound": ["Maqola topilmadi.", "Статья не найдена."],

    // Telegram kanal
    "tg.link": ["Telegram kanalimiz", "Наш Telegram-канал"],
    "tg.title": ["Yangi videolarni birinchi bo'lib ko'ring!", "Смотрите новинки первыми!"],
    "tg.text": ["Telegram kanalimizga obuna bo'ling — saytga qo'shilgan har bir yangi video u yerda darhol e'lon qilinadi.", "Подпишитесь на наш Telegram-канал — о каждом новом видео на сайте мы сразу сообщаем там."],
    "tg.btn": ["Obuna bo'lish", "Подписаться"],

    // Reklama sahifasi
    "footer.ads": ["Reklama", "Реклама"],
    "footer.stats": ["Statistika", "Статистика"],
    "ad.more": ["Batafsil →", "Подробнее →"],
    "ad.page.title": ["AnimeFan'da reklama", "Реклама на AnimeFan"],
    "ad.page.lead": ["Mahsulot yoki xizmatingizni anime, multfilm va kino muxlislariga ko'rsating.", "Покажите ваш товар или услугу любителям аниме, мультфильмов и кино."],
    "ad.page.who": ["Kimlar uchun sayt", "Для кого сайт"],
    "ad.page.whoText": ["Saytda bolalar multfilmlari, anime, o'zbek va rus kinolari bor. Bu — bolali oilalar, yoshlar va kino muxlislari uchun sayt. U o'zbek va rus tillarida, telefon va kompyuterda ishlaydi.", "На сайте есть детские мультфильмы, аниме, узбекское и русское кино. Это сайт для семей с детьми, молодёжи и любителей кино. Он работает на узбекском и русском языках, на телефоне и компьютере."],
    "ad.page.stats": ["Saytning hozirgi ko'rsatkichlari", "Текущие показатели сайта"],
    "ad.page.videos": ["Saytdagi videolar", "Видео на сайте"],
    "ad.page.places": ["Reklama joylari", "Места для рекламы"],
    "ad.place.home": ["Bosh sahifa banneri", "Баннер на главной странице"],
    "ad.place.homeText": ["Saytga kirgan har bir kishi birinchi ko'radigan joy — katta rasm ostida.", "Первое, что видит каждый посетитель, — сразу под большой афишей."],
    "ad.place.catalog": ["Katalog banneri", "Баннер в каталоге"],
    "ad.place.catalogText": ["Video qidirayotganlar ko'radigan joy — katalog va qidiruv natijalari tepasida.", "Его видят все, кто ищет видео, — над каталогом и результатами поиска."],
    "ad.size": ["O'lcham: 1200×200 px, JPG yoki PNG. Kompyuter va telefonda ko'rinadi.", "Размер: 1200×200 px, JPG или PNG. Показывается на компьютере и телефоне."],
    "ad.page.how": ["Qanday buyurtma beriladi", "Как заказать"],
    "ad.step1": ["Qo'ng'iroq qiling va reklama joyi hamda muddatini kelishib oling.", "Позвоните и договоритесь о месте и сроке размещения."],
    "ad.step2": ["Reklama rasmi va saytingiz yoki Telegram kanalingiz havolasini yuboring.", "Пришлите картинку и ссылку на ваш сайт или Telegram-канал."],
    "ad.step3": ["Reklamangiz saytda chiqadi.", "Ваша реклама появится на сайте."],
    "ad.price": ["Narx reklama joyi va muddatiga qarab kelishiladi.", "Цена договорная — зависит от места и срока."],
    "ad.call": ["Qo'ng'iroq qilish", "Позвонить"],
    "ad.statsLink": ["Batafsil statistika →", "Подробная статистика →"],

    // Reklama joyi
    "ad.label": ["Reklama", "Реклама"],
    "ad.title": ["Bu yerga siz reklamangizni qo'yishingiz mumkin", "Здесь может быть ваша реклама"],
    "ad.text": ["Mahsulot yoki xizmatingizni AnimeFan tomoshabinlariga ko'rsating. Qo'ng'iroq qiling:", "Покажите ваш товар или услугу зрителям AnimeFan. Звоните:"],

    // Pleer
    "p.speed": ["Tezlik", "Скорость"],
    "p.skipOp": ["Openingni o'tkazib yuborish", "Пропустить опенинг"],
    "p.cc": ["Subtitrni yoqish / o'chirish", "Включить / выключить субтитры"],
    "p.ruAudio": [
      "<b>Bu videoda rasmiy ruscha ovoz bor.</b> Ovoz ruscha bo'lmasa, o'ngdagi tugmani bosing. Bir marta tanlash kifoya, keyin o'zi eslab qoladi.",
      "<b>В этом видео есть официальная русская озвучка.</b> Если звучит не русский, нажмите кнопку справа. Выбрать нужно один раз — дальше запомнится."
    ],
    "p.ruAudio.steps": [
      "Video ustida <b>⚙</b> tugmasi chiqdi: <b>⚙</b> → <b>«Звуковая дорожка»</b> → <b>«Русский»</b> ni tanlang, keyin <b>«Tayyor»</b> ni bosing.",
      "На видео появилась кнопка <b>⚙</b>: нажмите <b>⚙</b> → <b>«Звуковая дорожка»</b> → <b>«Русский»</b>, затем <b>«Готово»</b>."
    ],
    "p.ruAudio.pick": ["⚙ Ovozni tanlash", "⚙ Выбрать озвучку"],
    "p.ruAudio.done": ["✅ Tayyor", "✅ Готово"],
    "p.quality": ["Sifat", "Качество"],
    "p.auto": ["Avto", "Авто"],
    "p.normal": ["Oddiy (1x)", "Обычная (1x)"],
    "p.resume": ["Davom ettirilmoqda: ", "Продолжаем с "],
    "p.volume": ["Ovoz", "Громкость"],
    "p.unavail": ["Bu video uchun mavjud emas", "Недоступно для этого видео"],
    "p.loadFail": ["Videoni yuklab bo'lmadi", "Не удалось загрузить видео"],
    "p.openSource": ["Asl manbada ochish", "Открыть в источнике"],
    "p.play": ["Ijro / Pauza (Space)", "Воспроизвести / Пауза (Space)"],
    "p.back": ["10 s orqaga (←)", "Назад на 10 с (←)"],
    "p.fwd": ["10 s oldinga (→)", "Вперёд на 10 с (→)"],
    "p.mute": ["Ovoz (M)", "Звук (M)"],
    "p.pip": ["Kichik oyna", "Картинка в картинке"],
    "p.fs": ["To'liq ekran (F)", "Полный экран (F)"],
    "p.err2": ["Video havolasi noto'g'ri.", "Неверная ссылка на видео."],
    "p.err5": ["Bu videoni brauzeringiz o'ynata olmadi.", "Ваш браузер не смог воспроизвести видео."],
    "p.err100": ["Video topilmadi — o'chirilgan yoki yopiq.", "Видео не найдено — удалено или скрыто."],
    "p.err101": ["Video egasi uni boshqa saytlarda ko'rsatishni taqiqlagan.", "Владелец запретил показ этого видео на других сайтах."],
    "p.err153": ["Videoni yuklab bo'lmadi. Saytni http:// yoki https:// orqali oching.", "Не удалось загрузить видео. Откройте сайт через http:// или https://."]
  };

  // Ma'lumotlardagi so'zlar tarjimasi (uz → ru)
  const WORDS = {
    // janrlar
    "Jangari": "Боевик", "Fantastika": "Фэнтези", "Maktab": "Школа", "Mistika": "Мистика",
    "Sarguzasht": "Приключения", "Komediya": "Комедия", "Bolalar": "Детский", "Ilmiy-fantastika": "Научная фантастика",
    "Isekai": "Исекай", "Drama": "Драма", "Psixologik": "Психологический", "Romantika": "Романтика",
    "Oilaviy": "Семейный", "Ta'limiy": "Обучающий", "Jinoyat": "Криминал", "Tarixiy": "Исторический",
    "Detektiv": "Детектив", "Kundalik hayot": "Повседневность", "Mexa": "Меха", "Dahshat": "Ужасы", "Ertak": "Сказка",
    "Sport": "Спорт", "Musiqiy": "Музыкальный",
    // tillar
    "Rus tilida": "На русском", "O'zbek tilida": "На узбекском", "Yaponcha, rus subtitrli": "Японский, русские субтитры",
    "So'zsiz": "Без слов",
    // studiyalar
    "Mosfilm": "Мосфильм", "Gorkiy kinostudiyasi": "Киностудия Горького", "Soyuzmultfilm": "Союзмультфильм",
    "Melnitsa": "Мельница", "Aeroplan": "Аэроплан", "Riki": "Рики", "Lenfilm": "Ленфильм", "O'zbekfilm": "Узбекфильм",
    "O'zbektelefilm": "Узбектелефильм", "Parovoz": "Паровоз",
    "Rus subtitrlari avtomatik yoqiladi": "Русские субтитры включаются автоматически",
    // eslatmalar
    "Rasmiy kanal hozircha faqat 1-qismni joylagan": "Официальный канал пока выложил только 1 серию",
    "Rasmiy kanal hozircha faqat 1–2-qismlarni joylagan": "Официальный канал пока выложил только 1–2 серии",
    "Rasmiy kanalda 1-qism va 1-mavsumning qisqa mazmuni bor": "На официальном канале есть 1 серия и краткий пересказ 1 сезона",
    "Rossiyada chizilgan, anime uslubidagi serial": "Российский мультсериал в стиле аниме",
    "Rasmiy kanalda 1 va 3-mavsumlarning 1-qismi bor": "На официальном канале есть 1 серия 1 и 3 сезонов",
    "Cartoon Network Rossiya kanalida 4 ta qism bor": "На канале Cartoon Network Россия доступны 4 серии",
    "Rasmiy kanalda 1-mavsum qismlari bitta uzun videoda": "На официальном канале серии 1 сезона собраны в одном длинном видео",
    "Rasmiy kanalda 1-mavsumning 6–10-qismlari bor": "На официальном канале есть серии 6–10 первого сезона",
    "Rasmiy kanalda bepul faqat 1-qism (rejissyor versiyasi)": "На официальном канале бесплатно только 1 серия (режиссёрская версия)",
    "Rasmiy kanalda bepul faqat 1-qism. Rus subtitrlari avtomatik yoqiladi": "На официальном канале бесплатно только 1 серия. Русские субтитры включаются автоматически",
    "Rasmiy kanal tanlangan qismlarni bepul ko'rsatadi": "Официальный канал бесплатно показывает избранные серии",
    "Yaponcha ovoz, ruscha subtitr (o'zi yoqiladi). 1-qismda rasmiy ruscha ovoz ham bor: «⚙ Ovozni tanlash» tugmasi. Rasmiy kanalda 1-qism va 2-mavsum boshlanishi bor": "Японская озвучка, русские субтитры (включаются сами). В 1 серии есть и официальная русская озвучка: кнопка «⚙ Выбрать озвучку». На официальном канале есть 1 серия и начало 2 сезона",
    "Rasmiy ruscha ovoz bor: video ostidagi «⚙ Ovozni tanlash» tugmasi bilan yoqiladi. Yaponcha ovozda ruscha subtitr ham bor. Rasmiy kanalda bepul faqat dastlabki qismlar bor": "Есть официальная русская озвучка: включается кнопкой «⚙ Выбрать озвучку» под видео. В японской озвучке есть и русские субтитры. На официальном канале бесплатно только первые серии",
    "Yaponcha ovoz, ruscha subtitr. Rasmiy ruscha ovozli variant ham bor: «1-qism (rasmiy ruscha ovoz)», ovoz «⚙ Ovozni tanlash» tugmasi bilan yoqiladi. Rasmiy kanalda bepul faqat 1-qism": "Японская озвучка, русские субтитры. Есть и вариант с официальной русской озвучкой: «1 серия (официальная русская озвучка)», озвучка включается кнопкой «⚙ Выбрать озвучку». На официальном канале бесплатно только 1 серия",
    "Rasmiy ruscha ovoz bor: video ostidagi «⚙ Ovozni tanlash» tugmasi bilan yoqiladi. Yaponcha ovozda ruscha subtitr ham bor. Rasmiy kanalda bepul faqat 1-qism":"Есть официальная русская озвучка: включается кнопкой «⚙ Выбрать озвучку» под видео. В японской озвучке есть и русские субтитры. На официальном канале бесплатно только 1 серия",
    "2-mavsum. Rasmiy ruscha ovoz bor: video ostidagi «⚙ Ovozni tanlash» tugmasi bilan yoqiladi. Rasmiy kanalda bepul faqat 1-qism":"2 сезон. Есть официальная русская озвучка: включается кнопкой «⚙ Выбрать озвучку» под видео. На официальном канале бесплатно только 1 серия",
    "Rasmiy ruscha ovoz bor: video ostidagi «⚙ Ovozni tanlash» tugmasi bilan yoqiladi. Rasmiy kanalda bepul faqat 1-qism":"Есть официальная русская озвучка: включается кнопкой «⚙ Выбрать озвучку» под видео. На официальном канале бесплатно только 1 серия",
    "Yaponcha ovoz, ruscha subtitr. Rasmiy kanalda bepul faqat 1-qism":"Японская озвучка, русские субтитры. На официальном канале бесплатно только 1 серия",
    "Yaponcha ovoz, ruscha subtitr. Rasmiy kanalda bepul faqat 1-qism (rejissyor versiyasi)": "Японская озвучка, русские субтитры. На официальном канале бесплатно только 1 серия (режиссёрская версия)",
    "Yaponcha ovoz, ruscha subtitr (o'zi yoqiladi). Rasmiy kanalda bepul faqat 1-qism": "Японская озвучка, русские субтитры (включаются сами). На официальном канале бесплатно только 1 серия",
    "Yaponcha ovoz, ruscha subtitr (o'zi yoqiladi). Rasmiy kanalda 22 qismning hammasi bor": "Японская озвучка, русские субтитры (включаются сами). На официальном канале есть все 22 серии",
    "Yaponcha ovoz, ruscha subtitr (o'zi yoqiladi). Rasmiy kanalda 1-qism va 2-mavsum boshlanishi bor": "Японская озвучка, русские субтитры (включаются сами). На официальном канале есть 1 серия и начало 2 сезона",
    "Yaponcha ovoz, ruscha subtitr (o'zi yoqiladi). Rasmiy kanalda bepul faqat 1-qism (uzaytirilgan, ~58 daqiqa)": "Японская озвучка, русские субтитры (включаются сами). На официальном канале бесплатно только 1 серия (удлинённая, ~58 минут)",
    "Yaponcha ovoz, ruscha subtitr (o'zi yoqiladi). Rasmiy kanalda bepul faqat dastlabki qismlar bor": "Японская озвучка, русские субтитры (включаются сами). На официальном канале бесплатно только первые серии",
    "Yaponcha ovoz, ruscha subtitr (o'zi yoqiladi). Rasmiy kanalda bepul faqat dastlabki qismlar bor (1-qism uzaytirilgan, ~58 daqiqa)": "Японская озвучка, русские субтитры (включаются сами). На официальном канале бесплатно только первые серии (1 серия удлинённая, ~58 минут)",
    "Yaponcha ovoz, ruscha subtitr (o'zi yoqiladi). Rasmiy kanalda 1-qism va 3-mavsum boshlanishi bor": "Японская озвучка, русские субтитры (включаются сами). На официальном канале есть 1 серия и начало 3 сезона",
    "Yaponcha ovoz, ruscha subtitr (o'zi yoqiladi). Rasmiy kanalda 6 ta qisqa qismning hammasi bitta videoda": "Японская озвучка, русские субтитры (включаются сами). На официальном канале все 6 коротких серий в одном видео",
    "Yaponcha ovoz, ruscha subtitr (videoning o'ziga yozilgan). Rasmiy kanaldagi maxsus son": "Японская озвучка, русские субтитры (вшиты в видео). Спецвыпуск с официального канала"
  };

  // Qism nomlaridagi iboralar
  const EP_PHRASES = [
    ["Barcha qismlar ketma-ket", "Все серии подряд"], ["Barcha qismlar (mega to'plam)", "Все серии (мега-сборник)"],
    ["Yangi yil to'plami", "Новогодний сборник"], ["Sarguzasht qismlari", "Приключенческие серии"],
    ["Xuddi kinodagidek", "Как в кино"], ["Oshxonada", "На кухне"], ["Futbol ishqibozi", "Футбольный болельщик"],
    ["Buvisi", "Бабушка"], ["Kaktus", "Кактус"], ["Shamaxa malikasi", "Шамаханская царица"],
    ["Uzoq qirg'oqlarda", "На дальних берегах"], ["Ot bilan yurish", "Ход конём"], ["Misr malikasi", "Принцесса Египта"],
    ["Oq toychoq", "Белый жеребёнок"], ["Qaysar jo'ja", "Упрямый цыплёнок"],
    ["Zumrad va Qimmat", "Зумрад и Киммат"], ["Echki va yetti uloqcha", "Волк и семеро козлят"],
    ["Irkit o'rdakcha", "Гадкий утёнок"], ["Qizil qalpoqcha", "Красная шапочка"],
    // 2026-12-09 qo'shilganlar
    ["Yana mahallada duv-duv gap (davomi)", "«Яна махаллада дув-дув гап» (продолжение)"],
    ["O'zbek tilida", "На узбекском языке"], ["Rus tilida", "На русском языке"],
    ["Tutqich bermaslarning yangi sarguzashtlari", "Новые приключения неуловимых"], ["Tutqich bermas qasoskorlar", "Неуловимые мстители"],
    ["Rossiya imperiyasi toji", "Корона Российской империи"],
    ["Alyosha Popovich va Tugarin Ilon", "Алёша Попович и Тугарин Змей"], ["Ilya Muromets va Bulbul-Qaroqchi", "Илья Муромец и Соловей-Разбойник"],
    ["Oltin ajdaho afsonasi", "Легенда о Золотом Драконе"], ["Boshlanishi", "Начало"], ["Dejavyu", "ДежаВю"],
    ["«Katta sir» filmi", "Фильм «Большой секрет»"], ["«Kratobotlarga qarshi» filmi", "Фильм «Фиксики против кработов»"],
    ["Eng yaxshi 10 qism", "10 лучших серий"], ["Eng yaxshi qismlar", "Лучшие серии"], ["Birinchi qismlar", "Первые серии"],
    ["Yangi qismlar", "Новые серии"], ["Quvnoq qismlar", "Весёлые серии"], ["Kulgili qismlar", "Забавные серии"], ["Qishki qismlar", "Зимние серии"],
    ["Katta to'plam", "Большой сборник"], ["Yangi sarguzashtlar", "Новые приключения"], ["O'rmondagi sarguzashtlar", "Приключения в лесу"],
    ["Maxsus son: London", "Спецвыпуск: Лондон"],
    ["Do'stlar", "Друзья"], ["Birlashgan o'zar", "Вместе сильнее"], ["Ochko'z xo'roz", "Жадный петух"], ["Alpomish", "Алпамыш"],
    ["Aqlli qizaloq", "Умная девочка"], ["Mirzo Ulug'bek bolaligi", "Детство Мирзо Улугбека"],
    ["Ranglar", "Цвета"], ["Muzqaymoq", "Мороженое"], ["Badantarbiya", "Зарядка"], ["Vohu-voh", "Ух ты!"],
    ["Toza qo'llar", "Чистые руки"], ["Ertaklar", "Сказки"], ["Qo'zichoq", "Ягнёнок"],
    ["(to'liq)", "(полностью)"], ["(to'plam)", "(сборник)"], ["(rasmiy ruscha ovoz)", "(официальная русская озвучка)"],
    ["Maxsus son: 1-mavsum 20 daqiqada", "Спецвыпуск: 1 сезон за 20 минут"],
    ["(rejissyor versiyasi)", "(режиссёрская версия)"],
    ["Tayyor bo'l! Tezkor saboq!", "Приготовься! Ускоренный курс!"],
    ["Chaqmoq uchirish! Aqlbovar qilmas tezlik!", "Молниеносный запуск! Невероятная скорость!"],
    ["Kuchli raqib! Giper Xorusud!", "Сильный соперник! Гипер Хорусуд!"],
    ["Yo'limizda Vayvron!", "Вайврон на пути!"],
    ["O'zingni qo'lga ol! Valtriyekka ishon!", "Соберись! Верь в Вальтриека!"],
    ["Kung-fu ustasi", "Мастер Кунг-Фу"], ["Mashhurlik uchun jang", "Битва за популярность"],
    ["Sirli qasoskor", "Таинственный мститель"], ["Uinton Liyaga qarshi", "Уинтон против Лии"]
  ];

  const LANGS = ["uz", "ru"];
  let lang = "uz";
  try {
    const saved = localStorage.getItem("animefan.lang");
    if (saved && LANGS.includes(JSON.parse(saved))) lang = JSON.parse(saved);
  } catch (e) {}

  const idx = () => (lang === "ru" ? 1 : 0);
  function t(key, params) {
    const row = DICT[key];
    let s = row ? row[idx()] : key;
    if (params) Object.keys(params).forEach((k) => (s = s.split("{" + k + "}").join(params[k])));
    return s;
  }
  const w = (s) => (lang === "ru" && s && WORDS[s]) || s || "";
  const hasCyr = (s) => /[а-яё]/i.test(s || "");

  function ep(s) {
    if (lang !== "ru" || !s) return s || "";
    EP_PHRASES.forEach(([a, b]) => (s = s.split(a).join(b)));
    return s
      .replace(/(\d+)\s*[–-]\s*(\d+)-qismlar/g, "серии $1–$2")
      .replace(/(\d+)-mavsum/g, "$1 сезон")
      .replace(/(\d+)-qism/g, "$1 серия")
      .replace(/(\d+)-film/g, "Фильм $1")
      .replace(/(\d+)-son/g, "выпуск $1");
  }

  // Video nomi va tavsifi tanlangan tilda
  const title = (m) => (lang === "ru" && hasCyr(m.alt) ? m.alt : m.title);
  const subtitle = (m) => (lang === "ru" && hasCyr(m.alt) ? m.title : m.alt || "");
  const desc = (m) => (lang === "ru" && window.MOVIES_RU && window.MOVIES_RU[m.id]) || m.desc || "";

  function setLang(l) {
    if (!LANGS.includes(l)) return;
    lang = l;
    try { localStorage.setItem("animefan.lang", JSON.stringify(l)); } catch (e) {}
    applyStatic();
    document.dispatchEvent(new CustomEvent("langchange"));
  }

  // HTML'dagi data-i18n belgili elementlarni tarjima qiladi
  function applyStatic() {
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-i18n]").forEach((el) => (el.textContent = t(el.dataset.i18n)));
    document.querySelectorAll("[data-i18n-ph]").forEach((el) => (el.placeholder = t(el.dataset.i18nPh)));
    document.querySelectorAll("[data-i18n-title]").forEach((el) => {
      el.title = t(el.dataset.i18nTitle);
      el.setAttribute("aria-label", el.title);
    });
  }

  window.AF_I18N = { t, w, ep, title, subtitle, desc, setLang, applyStatic, get lang() { return lang; } };
})();
