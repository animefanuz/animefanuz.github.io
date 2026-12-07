(function () {
  const app = document.getElementById("app");
  const search = document.getElementById("searchInput");
  const ddPanel = document.getElementById("ddPanel");
  const M = window.MOVIES || [];
  const { store, ytId } = window.AnimeFanPlayer;

  const TYPE_NAME = { anime: "Anime", multfilm: "Multfilmlar", kino: "Kinolar" };
  const TYPE_ONE = { anime: "Anime", multfilm: "Multfilm", kino: "Kino" };
  const SEASONS = { qish: "Qish", bahor: "Bahor", yoz: "Yoz", kuz: "Kuz" };
  const STATUS = { ongoing: "Davom etmoqda", finished: "Tugagan" };
  const AGES = ["0+", "6+", "12+", "16+", "18+"];
  const LISTS = { watching: "Ko'ryapman", planned: "Rejada", completed: "Ko'rib bo'ldim", dropped: "Tashlab ketdim" };
  const SORTS = { new: "Yangi qo'shilganlar", year: "Yili: yangidan eskiga", old: "Yili: eskidan yangiga", az: "Nomi: A–Z" };
  let player = null;

  document.getElementById("year").textContent = new Date().getFullYear();

  /* ---------- Yordamchilar ---------- */
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const uniq = (a) => [...new Set(a)];
  const byUz = (a, b) => String(a).localeCompare(String(b), "uz");
  const firstSrc = (m) => (m.episodes && m.episodes[0]) || m;
  const epKey = (m, n) => m.id + "~" + n;
  const lastEp = (m) => store.get("animefan.lastep." + m.id, 1);
  const progressOf = (m) => store.get("animefan.pct." + (m.episodes ? epKey(m, lastEp(m)) : m.id), 0);
  const epCount = (m) => (m.episodes ? m.episodes.length : 1);
  const genreLink = (g) => `<a href="#/katalog?janr=${encodeURIComponent(g)}">${esc(g)}</a>`;

  // Rasmlar: YouTube muqovasi (hqdefault har doim bor; 16:9 kartada qora chiziqlar kesiladi)
  M.forEach((m) => {
    const id = ytId(firstSrc(m).youtube);
    if (!m.poster && id) m.poster = "https://i.ytimg.com/vi/" + id + "/hqdefault.jpg";
    if (!m.banner && id) m.banner = "https://i.ytimg.com/vi/" + id + "/maxresdefault.jpg";
    m.genres = m.genres || [];
  });

  // Rasm yuklanmasa: zaxira rasmga o'tadi yoki 2 marta qayta urinadi
  window.retryImg = (img) => {
    if (img.dataset.fb && img.src !== img.dataset.fb) { img.src = img.dataset.fb; return; }
    const n = +(img.dataset.retry || 0);
    if (n >= 2) { img.remove(); return; }
    img.dataset.retry = n + 1;
    const src = img.src;
    setTimeout(() => { img.src = ""; img.src = src; }, 1500 * (n + 1));
  };

  /* ---------- Mening ro'yxatim (brauzerda saqlanadi) ---------- */
  const lists = () => store.get("animefan.lists", {});
  const favs = () => store.get("animefan.favs", {});
  const listOf = (id) => lists()[id] || "";
  const isFav = (id) => !!favs()[id];
  function setList(id, status) {
    const l = lists();
    if (status) l[id] = status; else delete l[id];
    store.set("animefan.lists", l);
  }
  function toggleFav(id) {
    const f = favs();
    if (f[id]) delete f[id]; else f[id] = 1;
    store.set("animefan.favs", f);
    return !!f[id];
  }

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
        if (navigator.clipboard) navigator.clipboard.writeText(donateCard.replace(/\s+/g, "")).then(done, () => {});
      }
    });
    box.querySelector("[data-close]").focus();
  }

  /* ---------- Janrlar menyusi (tepada) ---------- */
  const ALL_GENRES = uniq(M.flatMap((m) => m.genres)).sort(byUz);
  const ALL_YEARS = uniq(M.map((m) => m.year).filter(Boolean)).sort((a, b) => b - a);
  const ALL_LANGS = uniq(M.map((m) => m.lang).filter(Boolean)).sort(byUz);

  function renderMegaMenu() {
    const decades = uniq(ALL_YEARS.map((y) => Math.floor(y / 10) * 10)).sort((a, b) => b - a);
    ddPanel.innerHTML = `
      <div class="dd-inner">
        <div class="dd-col dd-genres">
          <h4>Janrlar</h4>
          <div class="dd-links">${ALL_GENRES.map((g) => `<a href="#/katalog?janr=${encodeURIComponent(g)}">${esc(g)} <small>${M.filter((m) => m.genres.includes(g)).length}</small></a>`).join("")}</div>
        </div>
        <div class="dd-col">
          <h4>Yillar</h4>
          <div class="dd-links">
            ${ALL_YEARS.slice(0, 8).map((y) => `<a href="#/katalog?yildan=${y}&yilgacha=${y}">${y}</a>`).join("")}
            ${decades.map((d) => `<a href="#/katalog?yildan=${d}&yilgacha=${d + 9}">${d}-yillar</a>`).join("")}
          </div>
        </div>
        <div class="dd-col">
          <h4>Fasllar</h4>
          <div class="dd-links">${Object.entries(SEASONS).map(([k, v]) => `<a href="#/katalog?fasl=${k}">${v}</a>`).join("")}</div>
          <h4>Turlar</h4>
          <div class="dd-links">${Object.entries(TYPE_NAME).map(([k, v]) => `<a href="#/${k}">${v}</a>`).join("")}</div>
          <h4>Holati</h4>
          <div class="dd-links">${Object.entries(STATUS).map(([k, v]) => `<a href="#/katalog?holat=${k}">${v}</a>`).join("")}</div>
        </div>
      </div>`;
  }
  const closeDD = () => { ddPanel.hidden = true; document.querySelector("[data-dd]")?.setAttribute("aria-expanded", "false"); };

  document.addEventListener("click", (e) => {
    const d = e.target.closest("[data-donate]");
    if (d) { e.preventDefault(); openDonate(); return; }
    const dd = e.target.closest("[data-dd]");
    if (dd) {
      ddPanel.hidden = !ddPanel.hidden;
      dd.setAttribute("aria-expanded", String(!ddPanel.hidden));
      return;
    }
    if (!e.target.closest("#ddPanel")) closeDD();
    else if (e.target.closest("a")) closeDD();
  });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeDD(); });

  /* ---------- Kartochkalar ---------- */
  function card(m) {
    const pct = progressOf(m);
    const fmt = m.format === "Film" ? "Film" : epCount(m) + (m.total && m.total > epCount(m) ? "/" + m.total : "") + " qism";
    return `
      <a class="card" href="#/watch/${m.id}">
        <div class="poster">
          ${m.poster ? `<img src="${m.poster}" alt="" loading="lazy" onerror="retryImg(this)">` : ""}
          <span class="tag">${TYPE_ONE[m.type]}</span>
          ${m.age ? `<span class="tag age">${esc(m.age)}</span>` : ""}
          <span class="tag eps">${fmt}</span>
          ${isFav(m.id) ? '<span class="tag fav" title="Sevimli">♥</span>' : ""}
          <div class="play-ico"><span><svg width="22" height="22" viewBox="0 0 24 24" fill="#fff"><path d="M8 5v14l11-7z"/></svg></span></div>
        </div>
        ${pct > 0.01 && pct < 0.98 ? `<div class="progress-mini"><i style="width:${pct * 100}%"></i></div>` : ""}
        <div class="card-body">
          <div class="card-title" title="${esc(m.title)}">${esc(m.title)}</div>
          <div class="card-sub">${[m.year ? m.year + (m.season ? " " + SEASONS[m.season].toLowerCase() : "") : "", esc(m.genres.slice(0, 2).join(", "))].filter(Boolean).join(" · ")}</div>
        </div>
      </a>`;
  }

  const section = (title, list, more) =>
    list.length ? `
      <section class="section">
        <div class="section-head"><h2>${title}</h2>${more ? `<a class="more" href="${more}">Barchasi →</a>` : ""}</div>
        <div class="row">${list.map(card).join("")}</div>
      </section>` : "";

  /* ---------- Bosh sahifa ---------- */
  function hero(m) {
    return `
      <div class="hero">
        ${m.banner || m.poster ? `<img class="hero-bg" src="${m.banner || m.poster}" data-fb="${m.poster || ""}" alt="" onerror="retryImg(this)">` : ""}
        <div class="hero-content">
          <div class="badges"><span class="badge">${TYPE_ONE[m.type]}</span>${m.age ? `<span class="badge ghost">${esc(m.age)}</span>` : ""}</div>
          <h1>${esc(m.title)}</h1>
          ${m.alt ? `<div class="hero-alt">${esc(m.alt)}</div>` : ""}
          <div class="meta"><span>${m.year}</span>${m.season ? `<span>${SEASONS[m.season]}</span>` : ""}<span>${m.format === "Film" ? "Film" : epCount(m) + " qism"}</span><span>${esc(m.genres.slice(0, 3).join(", "))}</span></div>
          <p>${esc(m.desc)}</p>
          <a class="btn btn-primary" href="#/watch/${m.id}"><svg width="20" height="20" viewBox="0 0 24 24" fill="#fff"><path d="M8 5v14l11-7z"/></svg> Tomosha qilish</a>
          <a class="btn btn-ghost" href="#/${m.type}">${TYPE_NAME[m.type]}</a>
        </div>
      </div>`;
  }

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
    const fresh = sortList(M.slice(), "new").slice(0, 12);
    app.innerHTML =
      hero(top) +
      section("Davom ettirish", cont) +
      section("Yangi qo'shilganlar", fresh, "#/katalog?sort=new") +
      section("Anime", M.filter((m) => m.type === "anime"), "#/anime") +
      section("Multfilmlar", M.filter((m) => m.type === "multfilm"), "#/multfilm") +
      section("Kinolar", M.filter((m) => m.type === "kino"), "#/kino") +
      `<section class="section">
        <div class="section-head"><h2>Janrlar</h2></div>
        <div class="genre-cloud">${ALL_GENRES.map((g) => `<a href="#/katalog?janr=${encodeURIComponent(g)}">${esc(g)}<small>${M.filter((m) => m.genres.includes(g)).length}</small></a>`).join("")}</div>
      </section>`;
  }

  /* ---------- Katalog va filtrlar ---------- */
  function sortList(list, sort) {
    const cmp = {
      new: (a, b) => byUz(b.added || "", a.added || "") || (b.year || 0) - (a.year || 0),
      year: (a, b) => (b.year || 0) - (a.year || 0) || byUz(a.title, b.title),
      old: (a, b) => (a.year || 0) - (b.year || 0) || byUz(a.title, b.title),
      az: (a, b) => byUz(a.title, b.title)
    }[sort] || ((a, b) => 0);
    return list.sort(cmp);
  }

  function applyFilters(p) {
    const genres = p.janr ? p.janr.split(",").filter(Boolean) : [];
    const q = (p.q || "").toLowerCase().trim();
    const maxAge = AGES.indexOf(p.yosh);
    let list = M.filter((m) =>
      (!p.tur || m.type === p.tur) &&
      genres.every((g) => m.genres.includes(g)) &&
      (!p.yildan || (m.year || 0) >= +p.yildan) &&
      (!p.yilgacha || (m.year || 0) <= +p.yilgacha) &&
      (!p.fasl || m.season === p.fasl) &&
      (!p.holat || m.status === p.holat) &&
      (!p.format || m.format === p.format) &&
      (!p.til || m.lang === p.til) &&
      (maxAge < 0 || AGES.indexOf(m.age) <= maxAge) &&
      (!q || [m.title, m.alt, m.studio, m.desc, ...m.genres].join(" ").toLowerCase().includes(q))
    );
    return sortList(list, p.sort || "new");
  }

  const buildHash = (base, p) => {
    const qs = Object.entries(p).filter(([, v]) => v).map(([k, v]) => k + "=" + encodeURIComponent(v)).join("&");
    return "#/" + base + (qs ? "?" + qs : "");
  };

  function chips(name, options, current, allLabel) {
    return `<div class="chips">
      ${allLabel ? `<button type="button" class="chip${!current ? " on" : ""}" data-f="${name}" data-v="">${allLabel}</button>` : ""}
      ${options.map(([v, label]) => `<button type="button" class="chip${current === v ? " on" : ""}" data-f="${name}" data-v="${esc(v)}">${esc(label)}</button>`).join("")}
    </div>`;
  }

  function renderCatalog(base, p) {
    const fixedType = TYPE_NAME[base] ? base : "";
    if (fixedType) p.tur = fixedType;
    const list = applyFilters(p);
    const genres = p.janr ? p.janr.split(",").filter(Boolean) : [];
    const activeCount = ["janr", "yildan", "yilgacha", "fasl", "holat", "format", "yosh", "til", "q"].filter((k) => p[k]).length + (fixedType ? 0 : p.tur ? 1 : 0);
    const title = p.q ? `Qidiruv: “${esc(p.q)}”` : fixedType ? TYPE_NAME[fixedType] : "Katalog";
    const yearOpts = (sel) => `<option value="">—</option>` + ALL_YEARS.map((y) => `<option value="${y}"${+sel === y ? " selected" : ""}>${y}</option>`).join("");
    const filtersOpen = store.get("animefan.filtersOpen", false);

    app.innerHTML = `
      <div class="catalog">
        <aside class="filters${filtersOpen ? " open" : ""}" id="filters">
          <div class="filters-head">
            <h3>Filtrlar</h3>
            ${activeCount ? `<a class="clear" href="${buildHash(base, fixedType ? {} : {})}">Tozalash</a>` : ""}
          </div>
          ${p.q ? `<div class="f-group"><label>Qidiruv</label><div class="chips"><button type="button" class="chip on" data-f="q" data-v="">${esc(p.q)} ✕</button></div></div>` : ""}
          ${fixedType ? "" : `<div class="f-group"><label>Turi</label>${chips("tur", Object.entries(TYPE_ONE), p.tur, "Hammasi")}</div>`}
          <div class="f-group"><label>Janrlar <small>bir nechtasini tanlash mumkin</small></label>
            <div class="chips">${ALL_GENRES.map((g) => `<button type="button" class="chip${genres.includes(g) ? " on" : ""}" data-g="${esc(g)}">${esc(g)}</button>`).join("")}</div>
          </div>
          <div class="f-group"><label>Yili</label>
            <div class="f-row">
              <select data-sel="yildan" aria-label="Yildan">${yearOpts(p.yildan)}</select>
              <span>—</span>
              <select data-sel="yilgacha" aria-label="Yilgacha">${yearOpts(p.yilgacha)}</select>
            </div>
          </div>
          <div class="f-group"><label>Fasli</label>${chips("fasl", Object.entries(SEASONS), p.fasl, "Hammasi")}</div>
          <div class="f-group"><label>Holati</label>${chips("holat", Object.entries(STATUS), p.holat, "Hammasi")}</div>
          <div class="f-group"><label>Format</label>${chips("format", [["Serial", "Serial"], ["Film", "Film"]], p.format, "Hammasi")}</div>
          <div class="f-group"><label>Yosh chegarasi <small>shu yoshgacha</small></label>${chips("yosh", AGES.map((a) => [a, a]), p.yosh, "Hammasi")}</div>
          ${ALL_LANGS.length > 1 ? `<div class="f-group"><label>Tili</label>${chips("til", ALL_LANGS.map((l) => [l, l]), p.til, "Hammasi")}</div>` : ""}
        </aside>
        <section class="results">
          <div class="results-head">
            <h2>${title} <small>${list.length} ta</small></h2>
            <div class="results-tools">
              <button type="button" class="btn btn-ghost f-toggle" data-ftoggle>Filtrlar${activeCount ? ` (${activeCount})` : ""}</button>
              <select data-sel="sort" aria-label="Saralash">${Object.entries(SORTS).map(([k, v]) => `<option value="${k}"${(p.sort || "new") === k ? " selected" : ""}>${v}</option>`).join("")}</select>
            </div>
          </div>
          ${list.length ? `<div class="grid">${list.map(card).join("")}</div>` : `<p class="empty">Bu filtrlar bo'yicha hech narsa topilmadi. <a href="${buildHash(base, {})}">Filtrlarni tozalash</a></p>`}
        </section>
      </div>`;

    const go = (patch) => {
      const next = Object.assign({}, p, patch);
      if (fixedType) delete next.tur;
      location.hash = buildHash(base, next);
    };
    app.querySelector(".catalog").addEventListener("click", (e) => {
      const c = e.target.closest("[data-f]");
      if (c) { go({ [c.dataset.f]: c.dataset.v }); return; }
      const g = e.target.closest("[data-g]");
      if (g) {
        const set = new Set(genres);
        set.has(g.dataset.g) ? set.delete(g.dataset.g) : set.add(g.dataset.g);
        go({ janr: [...set].join(",") });
        return;
      }
      if (e.target.closest("[data-ftoggle]")) {
        const f = document.getElementById("filters");
        f.classList.toggle("open");
        store.set("animefan.filtersOpen", f.classList.contains("open"));
      }
    });
    app.querySelectorAll("[data-sel]").forEach((s) => s.addEventListener("change", () => go({ [s.dataset.sel]: s.value })));
  }

  /* ---------- Mening ro'yxatim ---------- */
  function renderMyList(tab) {
    const l = lists(), f = favs();
    const tabs = [["fav", "♥ Sevimlilar"], ...Object.entries(LISTS)];
    tab = tabs.some(([k]) => k === tab) ? tab : "watching";
    const count = (k) => (k === "fav" ? Object.keys(f).length : Object.values(l).filter((s) => s === k).length);
    const items = M.filter((m) => (tab === "fav" ? f[m.id] : l[m.id] === tab));
    app.innerHTML = `
      <section class="section">
        <div class="section-head"><h2>Mening ro'yxatim</h2></div>
        <div class="tabs">${tabs.map(([k, v]) => `<a class="tab${k === tab ? " on" : ""}" href="#/royxat/${k}">${v} <small>${count(k)}</small></a>`).join("")}</div>
        ${items.length ? `<div class="grid">${items.map(card).join("")}</div>` :
          `<p class="empty">Bu ro'yxat hozircha bo'sh. Video sahifasida <b>“Ro'yxatga qo'shish”</b> tugmasini bosing.<br><small>Ro'yxat shu brauzerda saqlanadi.</small></p>`}
      </section>`;
  }

  /* ---------- Video sahifasi ---------- */
  function infoRow(label, value) { return value ? `<dt>${label}</dt><dd>${value}</dd>` : ""; }

  function renderWatch(id, epArg) {
    const m = M.find((x) => x.id === id);
    if (!m) { app.innerHTML = '<section class="section"><p class="empty">Video topilmadi.</p></section>'; return; }

    let ep = null, n = 0;
    if (m.episodes && m.episodes.length) {
      n = Math.min(m.episodes.length, Math.max(1, parseInt(epArg, 10) || lastEp(m)));
      ep = m.episodes[n - 1];
      store.set("animefan.lastep." + m.id, n);
    }
    const title = m.title + (ep && m.episodes.length > 1 ? " — " + (ep.title || n + "-qism") : "");
    document.title = title + " — AnimeFan";

    const score = (x) => x.genres.filter((g) => m.genres.includes(g)).length * 2 + (x.type === m.type ? 3 : 0);
    const similar = M.filter((x) => x.id !== m.id).sort((a, b) => score(b) - score(a)).slice(0, 8);
    const cur = listOf(m.id);
    const yearHtml = m.year ? `<a href="#/katalog?yildan=${m.year}&yilgacha=${m.year}">${m.year}</a>` + (m.season ? `, <a href="#/katalog?fasl=${m.season}">${SEASONS[m.season].toLowerCase()}</a>` : "") : "";
    const epsHtml = m.format === "Film" ? (epCount(m) > 1 ? epCount(m) + " qismli film" : "") : (m.total ? m.total + " ta" : "") + (m.episodes ? (m.total ? ", saytda " : "Saytda ") + epCount(m) + " ta" : "");

    app.innerHTML = `
      <div class="watch">
        <div class="watch-main">
          <div id="playerBox"></div>
          ${ep && m.episodes.length > 1 ? `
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
            <div class="title-row">
              <div>
                <h1>${esc(m.title)}</h1>
                ${m.alt ? `<div class="alt">${esc(m.alt)}</div>` : ""}
              </div>
              <div class="actions">
                <select class="list-select${cur ? " on" : ""}" data-list aria-label="Ro'yxatga qo'shish">
                  <option value="">${cur ? "Ro'yxatdan olib tashlash" : "+ Ro'yxatga qo'shish"}</option>
                  ${Object.entries(LISTS).map(([k, v]) => `<option value="${k}"${cur === k ? " selected" : ""}>${v}</option>`).join("")}
                </select>
                <button class="fav-btn${isFav(m.id) ? " on" : ""}" data-fav title="Sevimlilarga qo'shish" aria-pressed="${isFav(m.id)}">♥</button>
              </div>
            </div>
            ${m.note ? `<div class="note">ℹ ${esc(m.note)}</div>` : ""}
            <dl class="info">
              ${infoRow("Turi", TYPE_ONE[m.type] + (m.format ? " · " + esc(m.format) : ""))}
              ${infoRow("Yili", yearHtml)}
              ${infoRow("Holati", m.status ? STATUS[m.status] : "")}
              ${infoRow("Qismlar", epsHtml)}
              ${infoRow("Janrlar", m.genres.map(genreLink).join(", "))}
              ${infoRow("Yosh chegarasi", m.age ? `<span class="age-pill">${esc(m.age)}</span>` : "")}
              ${infoRow("Tili", esc(m.lang || ""))}
              ${infoRow("Studiya", esc(m.studio || ""))}
            </dl>
            <p class="desc">${esc(m.desc)}</p>
            ${donateOn ? `
              <div class="donate-box">
                <div><b>Sayt sizga yoqdimi?</b><span>AnimeFan bepul — loyihani qo'llab-quvvatlab, yangi videolar qo'shilishiga yordam bering.</span></div>
                <button class="btn btn-primary" data-donate>❤ Qo'llab-quvvatlash</button>
              </div>` : ""}
          </div>
        </div>
        <aside class="side">
          <h3>O'xshashlari</h3>
          ${similar.map((s) => `
            <a class="side-item" href="#/watch/${s.id}">
              <div class="thumb">${s.poster ? `<img src="${s.poster}" alt="" loading="lazy" onerror="retryImg(this)">` : ""}</div>
              <div><b>${esc(s.title)}</b><small>${TYPE_ONE[s.type]} · ${s.year || ""}${s.age ? " · " + esc(s.age) : ""}</small></div>
            </a>`).join("")}
        </aside>
      </div>`;

    const sel = app.querySelector("[data-list]");
    sel.addEventListener("change", () => {
      setList(m.id, sel.value);
      sel.classList.toggle("on", !!sel.value);
      sel.options[0].textContent = sel.value ? "Ro'yxatdan olib tashlash" : "+ Ro'yxatga qo'shish";
      toast(sel.value ? "“" + LISTS[sel.value] + "” ro'yxatiga qo'shildi" : "Ro'yxatdan olib tashlandi");
    });
    app.querySelector("[data-fav]").addEventListener("click", (e) => {
      const on = toggleFav(m.id);
      e.currentTarget.classList.toggle("on", on);
      e.currentTarget.setAttribute("aria-pressed", on);
      toast(on ? "Sevimlilarga qo'shildi ♥" : "Sevimlilardan olib tashlandi");
    });

    const source = ep ? Object.assign({ poster: m.poster, cc: m.cc }, ep, { id: epKey(m, n) }) : m;
    player = window.AnimeFanPlayer.create(document.getElementById("playerBox"), source);
    window.scrollTo(0, 0);
  }

  /* ---------- Kichik xabar ---------- */
  let toastTimer;
  function toast(text) {
    let t = document.querySelector(".site-toast");
    if (!t) { t = document.createElement("div"); t.className = "site-toast"; document.body.appendChild(t); }
    t.textContent = text;
    t.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove("show"), 2000);
  }

  /* ---------- Yo'naltirish (router) ---------- */
  function parseHash() {
    const raw = location.hash.replace(/^#\/?/, "");
    const [path, qs] = raw.split("?");
    const parts = path.split("/").map((s) => decodeURIComponent(s));
    const params = {};
    new URLSearchParams(qs || "").forEach((v, k) => (params[k] = v));
    return { page: parts[0] || "home", parts, params };
  }

  let lastPath = null;
  function route() {
    if (player) { player.destroy(); player = null; }
    closeDD();
    document.title = "AnimeFan — anime, multfilmlar, kinolar";
    const { page, parts, params } = parseHash();
    const path = parts.join("/");
    const samePage = path === lastPath; // faqat filtr o'zgarsa — sahifa tepaga sakramaydi
    lastPath = path;
    document.querySelectorAll("[data-nav]").forEach((a) => a.classList.toggle("active", a.dataset.nav === page));
    if (page !== "katalog" || !params.q) search.value = "";

    if (page === "watch") renderWatch(parts[1] || "", parts[2]);
    else if (page === "katalog" || TYPE_NAME[page]) renderCatalog(page, params);
    else if (page === "search") location.replace(buildHash("katalog", { q: parts[1] || "" }));
    else if (page === "royxat") renderMyList(parts[1]);
    else if (page === "tasodifiy" && M.length) location.replace("#/watch/" + M[Math.floor(Math.random() * M.length)].id);
    else renderHome();
    if (page !== "watch" && !samePage) window.scrollTo(0, 0);
  }

  let t;
  search.addEventListener("input", () => {
    clearTimeout(t);
    t = setTimeout(() => {
      const q = search.value.trim();
      if (q) location.hash = buildHash("katalog", { q });
      else if (parseHash().params.q) location.hash = "#/katalog";
    }, 300);
  });

  renderMegaMenu();
  window.addEventListener("hashchange", route);
  route();
})();
