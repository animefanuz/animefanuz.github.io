/*
  STATISTIKA
  ----------
  Kuniga nechta odam kirgani, nechta sahifa ochilgani va qaysi video ko'p ko'rilgani.
  Izohlar bilan bir xil Firebase sozlamasidan foydalanadi (js/config.js → firebase).
  Firebase ulanmagan bo'lsa — hech narsa sanalmaydi.
  Kompyuteringizda (localhost) sinab ko'rganingiz sanalmaydi.

  Qo'shimcha: config.js → firebase.measurementId ("G-...") yozilsa, Google Analytics ham ishlaydi.
*/
(function () {
  const S = window.AnimeFanSocial;
  const { store } = window.AnimeFanPlayer;
  const FB = (window.SITE_CONFIG && window.SITE_CONFIG.firebase) || {};
  const enabled = !!(S && S.shared);
  const isLocal = /^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname);
  const track = enabled && !isLocal;
  const TOP_CACHE_MS = 10 * 60 * 1000;

  // Toshkent vaqti bo'yicha sana: "2026-12-09"
  const dayKey = (offsetDays) => new Date(Date.now() + 5 * 3600e3 - (offsetDays || 0) * 864e5).toISOString().slice(0, 10);

  // Sahifa yuklangandan keyin ulanamiz — sayt tezligiga ta'sir qilmasin
  const pageReady = new Promise((res) => {
    // Brauzer bo'sh qolganda (foydalanuvchi hech narsa qilmayotganda) — telefon qotmasligi uchun
    const go = () => setTimeout(() => (window.requestIdleCallback ? requestIdleCallback(res, { timeout: 6000 }) : res()), 2500);
    if (document.readyState === "complete") go(); else window.addEventListener("load", go, { once: true });
  });

  /* ---------- Google Analytics (ixtiyoriy) ---------- */
  const GA = /^G-[A-Z0-9]+$/i.test(FB.measurementId || "") && !isLocal ? FB.measurementId : "";
  if (GA) {
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag("js", new Date());
    window.gtag("config", GA, { send_page_view: false });
    const s = document.createElement("script");
    s.async = true;
    s.src = "https://www.googletagmanager.com/gtag/js?id=" + GA;
    document.head.appendChild(s);
  }

  /* ---------- Sanash ---------- */
  const countedMovies = new Set();
  let lastKey = null;
  let lastHit = Promise.resolve();

  function pageview(movieId) {
    const key = location.hash || "#/";
    if (key === lastKey) return lastHit;
    lastKey = key;
    if (GA) window.gtag("event", "page_view", { page_location: location.href, page_title: document.title });
    if (!track) return lastHit;
    const countMovie = movieId && !countedMovies.has(movieId);
    if (countMovie) countedMovies.add(movieId);
    lastHit = lastHit.then(async () => {
      await pageReady;
      try {
        const c = await S.connect();
        if (!c) return;
        const { F, db } = c;
        const day = dayKey();
        const firstToday = store.get("animefan.seen", "") !== day;
        await F.setDoc(F.doc(db, "days", day), { views: F.increment(1), visitors: F.increment(firstToday ? 1 : 0) }, { merge: true });
        if (firstToday) store.set("animefan.seen", day);
        if (countMovie) await F.setDoc(F.doc(db, "views", movieId), { n: F.increment(1) }, { merge: true });
      } catch (e) { /* statistika ishlamasa ham sayt ishlayveradi */ }
    });
    return lastHit;
  }

  /* ---------- O'qish ---------- */
  async function movieViews(movieId) {
    if (!enabled) return null;
    await lastHit;
    const c = await S.connect();
    if (!c) return null;
    const d = await c.F.getDoc(c.F.doc(c.db, "views", movieId));
    return d.exists() ? d.data().n || 0 : 0;
  }

  async function topViews(n) {
    if (!enabled) return [];
    try {
      const cached = JSON.parse(sessionStorage.getItem("animefan.top") || "null");
      if (cached && Date.now() - cached.at < TOP_CACHE_MS && cached.list.length >= n) return cached.list.slice(0, n);
    } catch (e) {}
    const c = await S.connect();
    if (!c) return [];
    const { F, db } = c;
    const snap = await F.getDocs(F.query(F.collection(db, "views"), F.orderBy("n", "desc"), F.limit(n)));
    const list = snap.docs.map((d) => ({ id: d.id, n: d.data().n || 0 }));
    try { sessionStorage.setItem("animefan.top", JSON.stringify({ at: Date.now(), list })); } catch (e) {}
    return list;
  }

  // Oxirgi `count` kun: [{ day, views, visitors }] — eskisidan yangisiga
  async function lastDays(count) {
    if (!enabled) return [];
    const c = await S.connect();
    if (!c) return [];
    const { F, db } = c;
    const from = dayKey(count - 1);
    const snap = await F.getDocs(F.query(F.collection(db, "days"), F.where(F.documentId(), ">=", from)));
    const got = {};
    snap.docs.forEach((d) => (got[d.id] = d.data()));
    const out = [];
    for (let i = count - 1; i >= 0; i--) {
      const day = dayKey(i);
      out.push({ day, views: (got[day] && got[day].views) || 0, visitors: (got[day] && got[day].visitors) || 0 });
    }
    return out;
  }

  window.AnimeFanStats = { enabled, tracking: track, pageview, movieViews, topViews, lastDays };
})();
