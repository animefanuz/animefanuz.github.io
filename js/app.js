(function () {
  const app = document.getElementById("app");
  const search = document.getElementById("searchInput");
  const M = window.MOVIES;
  const { store, ytId } = window.AnimeFanPlayer;
  const TYPE_NAME = { kino: "Kinolar", multfilm: "Multfilmlar", anime: "Anime" };
  const TYPE_ONE = { kino: "Kino", multfilm: "Multfilm", anime: "Anime" };
  let player = null;

  document.getElementById("year").textContent = new Date().getFullYear();

  // Rasm yuklanmasa — 2 marta qayta urinib ko'radi, keyin olib tashlaydi
  window.retryImg = (img) => {
    const n = +(img.dataset.retry || 0);
    if (n >= 2) { img.remove(); return; }
    img.dataset.retry = n + 1;
    const src = img.src;
    setTimeout(() => { img.src = ""; img.src = src; }, 1500 * (n + 1));
  };

  /* ---------- Donat (qo'llab-quvvatlash) ---------- */
  const D = (window.SITE_CONFIG && window.SITE_CONFIG.donate) || {};
  const donateLinks = (D.links || []).filter((l) => l && /^https:\/\//i.test(l.url || ""));
  const donateCard = String(D.card || "").trim();
  const isLocal = /^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname);
  const donateReady = donateLinks.length > 0 || !!donateCard;
  const donateOn = donateReady || isLocal; // sozlanmagan bo'lsa — faqat kompyuterda ko'rinadi
  document.querySelectorAll(".donate-only").forEach((el) => (el.hidden = !donateOn));

  function openDonate() {
    const old = document.querySelector(".modal");
    if (old) old.remove();
    const box = document.createElement("div");
    box.className = "modal";
    box.innerHTML = `
      <div class="modal-card" role="dialog" aria-modal="true" aria-labelledby="donateTitle">
        <button class="modal-x" data-close aria-label="Yopish">×</button>
        <div class="modal-heart">❤</div>
        <h2 id="donateTitle">${esc(D.title || "Saytni qo'llab-quvvatlang")}</h2>
        <p>${esc(D.text || "")}</p>
        ${donateReady ? `
          <div class="donate-links">
            ${donateLinks.map((l) => `<a class="btn btn-primary" href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.name || "To'lash")}</a>`).join("")}
          </div>
          ${donateCard ? `
            <div class="donate-card">
              <div><small>Karta raqami</small><b>${esc(donateCard)}</b>${D.cardOwner ? `<small>${esc(D.cardOwner)}</small>` : ""}</div>
              <button class="btn btn-ghost" data-copy>Nusxalash</button>
            </div>` : ""}
        ` : `
          <div class="donate-setup">
            <b>Hali sozlanmagan.</b> <code>js/config.js</code> faylida Payme / Click havolangizni yoki karta raqamingizni yozing.
            Bu eslatma faqat sizning kompyuteringizda ko'rinadi — internetdagi saytda sozlanmagan tugma yashirin bo'ladi.
          </div>`}
      </div>`;
    document.body.appendChild(box);
    document.body.style.overflow = "hidden";
    const close = () => { box.remove(); document.body.style.overflow = ""; document.removeEventListener("keydown", onEsc); };
    const onEsc = (e) => { if (e.key === "Escape") close(); };
    document.addEventListener("keydown", onEsc);
    box.addEventListener("click", (e) => {
      if (e.target === box || e.target.closest("[data-close]")) close();
      const copy = e.target.closest("[data-copy]");
      if (copy) {
        const done = () => { copy.textContent = "Nusxalandi ✓"; setTimeout(() => (copy.textContent = "Nusxalash"), 1800); };
        const digits = donateCard.replace(/\s+/g, "");
        if (navigator.clipboard) navigator.clipboard.writeText(digits).then(done, () => {});
      }
    });
    box.querySelector("[data-close]").focus();
  }

  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-donate]");
    if (b) { e.preventDefault(); openDonate(); }
  });

  // YouTube videolari uchun plakat bo'lmasa — YouTube rasmini olamiz
  M.forEach((m) => {
    if (m.poster) return;
    const first = m.youtube || (m.episodes && m.episodes[0] && m.episodes[0].youtube);
    const id = ytId(first);
    if (id) m.poster = "https://i.ytimg.com/vi/" + id + "/hqdefault.jpg";
  });

  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const srcOf = (m) => (m.episodes && m.episodes[0]) || m;
  const hasHD = (m) => { const s = srcOf(m); return !!s.hls || !!s.youtube || Object.keys(s.mp4 || {}).some((k) => +k >= 720); };
  const epKey = (m, n) => m.id + "~" + n;
  const lastEp = (m) => store.get("animefan.lastep." + m.id, 1);
  const progressOf = (m) => store.get("animefan.pct." + (m.episodes ? epKey(m, lastEp(m)) : m.id), 0);
  const subLine = (m) => m.year + " · " + (m.episodes ? m.episodes.length + " qism" : esc(m.genres[0] || ""));

  function card(m) {
    const pct = progressOf(m);
    return `
      <a class="card" href="#/watch/${m.id}">
        <div class="poster">
          <span class="tag">${TYPE_ONE[m.type]}</span>
          ${hasHD(m) ? '<span class="tag hd">HD</span>' : ""}
          ${esc(m.title)}
          ${m.poster ? `<img src="${m.poster}" alt="" loading="lazy" onerror="retryImg(this)">` : ""}
          <div class="play-ico"><span><svg width="22" height="22" viewBox="0 0 24 24" fill="#fff"><path d="M8 5v14l11-7z"/></svg></span></div>
        </div>
        ${pct > 0.01 && pct < 0.98 ? `<div class="progress-mini"><i style="width:${pct * 100}%"></i></div>` : ""}
        <div class="card-body">
          <div class="card-title">${esc(m.title)}</div>
          <div class="card-sub">${subLine(m)}</div>
        </div>
      </a>`;
  }

  const section = (title, list, asRow) =>
    list.length ? `<section class="section"><h2>${title}</h2><div class="${asRow ? "row" : "grid"}">${list.map(card).join("")}</div></section>` : "";

  function hero(m) {
    return `
      <div class="hero">
        ${m.poster ? `<div class="hero-bg" style="background-image:url('${m.poster}')"></div>` : ""}
        <div class="hero-content">
          <span class="badge">${TYPE_ONE[m.type]}</span>
          <h1>${esc(m.title)}</h1>
          <div class="meta"><span>${m.year}</span><span>${esc(m.duration)}</span><span>${esc(m.genres.join(", "))}</span>${hasHD(m) ? "<span>1080p</span>" : ""}</div>
          <p>${esc(m.desc)}</p>
          <a class="btn btn-primary" href="#/watch/${m.id}"><svg width="20" height="20" viewBox="0 0 24 24" fill="#fff"><path d="M8 5v14l11-7z"/></svg> Tomosha qilish</a>
          <a class="btn btn-ghost" href="#/${m.type}">${TYPE_NAME[m.type]}</a>
        </div>
      </div>`;
  }

  // Hali video qo'shilmagan bo'lsa — kutib olish banneri
  function welcome() {
    return `
      <div class="hero hero-empty">
        <div class="hero-content">
          <img src="img/logo.svg" width="76" height="76" alt="" class="hero-logo">
          <h1>AnimeFan'ga xush kelibsiz!</h1>
          <p>Bu yerda anime, multfilm va kinolarni bepul tomosha qilasiz. Videolar tez orada qo'shiladi — kuzatib boring!</p>
          ${donateOn ? `<button class="btn btn-primary" data-donate>❤ Qo'llab-quvvatlash</button>` : ""}
        </div>
      </div>`;
  }

  function renderHome() {
    if (!M.length) { app.innerHTML = welcome(); return; }
    const featured = M.filter((m) => m.featured);
    const top = featured[Math.floor(Math.random() * featured.length)] || M[0];
    const cont = M.filter((m) => { const p = progressOf(m); return p > 0.01 && p < 0.98; });
    app.innerHTML =
      hero(top) +
      section("Davom ettirish", cont, true) +
      section("Anime", M.filter((m) => m.type === "anime"), true) +
      section("Multfilmlar", M.filter((m) => m.type === "multfilm"), true) +
      section("Kinolar", M.filter((m) => m.type === "kino"), true);
  }

  function renderList(type) {
    const list = M.filter((m) => m.type === type);
    app.innerHTML = section(TYPE_NAME[type], list) || `<section class="section"><h2>${TYPE_NAME[type]}</h2><p class="empty">Hozircha video yo'q.</p></section>`;
  }

  function renderSearch(q) {
    const s = q.toLowerCase();
    const list = M.filter((m) => (m.title + " " + m.genres.join(" ") + " " + m.desc).toLowerCase().includes(s));
    app.innerHTML = `<section class="section"><h2>Qidiruv: “${esc(q)}”</h2>${list.length ? `<div class="grid">${list.map(card).join("")}</div>` : '<p class="empty">Hech narsa topilmadi.</p>'}</section>`;
  }

  function renderWatch(id, epArg) {
    const m = M.find((x) => x.id === id);
    if (!m) { app.innerHTML = '<section class="section"><p class="empty">Video topilmadi.</p></section>'; return; }

    // Qismlar (seriyalar)
    let ep = null, n = 0;
    if (m.episodes && m.episodes.length) {
      n = Math.min(m.episodes.length, Math.max(1, parseInt(epArg, 10) || lastEp(m)));
      ep = m.episodes[n - 1];
      store.set("animefan.lastep." + m.id, n);
    }
    const title = m.title + (ep ? " — " + (ep.title || n + "-qism") : "");
    document.title = title + " — AnimeFan";

    const similar = M.filter((x) => x.id !== m.id).sort((a, b) => (b.type === m.type) - (a.type === m.type)).slice(0, 6);
    app.innerHTML = `
      <div class="watch">
        <div>
          <div id="playerBox"></div>
          ${ep ? `
            <div class="episodes">
              <h3>Qismlar <small>${m.episodes.length} ta</small></h3>
              <div class="ep-list">
                ${m.episodes.map((e, i) => {
                  const p = store.get("animefan.pct." + epKey(m, i + 1), 0);
                  return `<a href="#/watch/${m.id}/${i + 1}" class="ep${i + 1 === n ? " on" : ""}${p >= 0.98 ? " seen" : ""}" title="${esc(e.title || "")}">
                    <b>${i + 1}</b><span>${esc(e.title || i + 1 + "-qism")}</span>
                  </a>`;
                }).join("")}
              </div>
            </div>` : ""}
          <div class="watch-info">
            <h1>${esc(title)}</h1>
            <div class="meta"><span>${TYPE_ONE[m.type]}</span><span>${m.year}</span><span>${esc(m.duration)}</span></div>
            <p>${esc(m.desc)}</p>
            <div class="genres">${m.genres.map((g) => `<span>${esc(g)}</span>`).join("")}</div>
            ${donateOn ? `
              <div class="donate-box">
                <div><b>Sayt sizga yoqdimi?</b><span>AnimeFan bepul — loyihani qo'llab-quvvatlab, yangi videolar qo'shilishiga yordam bering.</span></div>
                <button class="btn btn-primary" data-donate>❤ Qo'llab-quvvatlash</button>
              </div>` : ""}
          </div>
        </div>
        <aside class="side">
          <h3>O'xshash videolar</h3>
          ${similar.map((s) => `
            <a class="side-item" href="#/watch/${s.id}">
              <div class="thumb">${s.poster ? `<img src="${s.poster}" alt="" loading="lazy" onerror="retryImg(this)">` : ""}</div>
              <div><b>${esc(s.title)}</b><small>${TYPE_ONE[s.type]} · ${subLine(s)}</small></div>
            </a>`).join("")}
        </aside>
      </div>`;

    const source = ep ? Object.assign({ poster: m.poster }, ep, { id: epKey(m, n) }) : m;
    player = window.AnimeFanPlayer.create(document.getElementById("playerBox"), source);
    window.scrollTo(0, 0);
  }

  function route() {
    if (player) { player.destroy(); player = null; }
    document.title = "AnimeFan — anime, multfilmlar, kinolar";
    const parts = location.hash.replace(/^#\/?/, "").split("/");
    const page = parts[0] || "home";
    document.querySelectorAll("[data-nav]").forEach((a) => a.classList.toggle("active", a.dataset.nav === page));
    if (page === "watch") renderWatch(decodeURIComponent(parts[1] || ""), parts[2]);
    else if (page === "search") renderSearch(decodeURIComponent(parts[1] || ""));
    else if (TYPE_NAME[page]) renderList(page);
    else renderHome();
  }

  let t;
  search.addEventListener("input", () => {
    clearTimeout(t);
    t = setTimeout(() => {
      const q = search.value.trim();
      location.hash = q ? "#/search/" + encodeURIComponent(q) : "#/";
    }, 250);
  });

  window.addEventListener("hashchange", route);
  route();
})();
