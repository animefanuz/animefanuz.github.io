(function () {
  const I = window.AF_I18N;
  const t = I.t;
  const app = document.getElementById("app");
  const search = document.getElementById("searchInput");
  const suggest = document.getElementById("suggest");
  const ddPanel = document.getElementById("ddPanel");
  const ALL = window.MOVIES || [];
  const { store, ytId } = window.AnimeFanPlayer;

  const TYPE_KEYS = ["anime", "multfilm", "kino"];
  const SEASON_KEYS = ["qish", "bahor", "yoz", "kuz"];
  const STATUS_KEYS = ["ongoing", "finished"];
  const AGES = ["0+", "6+", "12+", "16+", "18+"];
  const LIST_KEYS = ["watching", "planned", "completed", "dropped"];
  const SORT_KEYS = ["new", "year", "old", "az"];
  let player = null;

  document.getElementById("year").textContent = new Date().getFullYear();

  /* ---------- Sozlamalar ---------- */
  const S = {
    get kids() { return store.get("animefan.kids", false); },
    get autonext() { return store.get("animefan.autonext", true); },
    get theme() { return store.get("animefan.theme", "dark"); },
    get cards() { return store.get("animefan.cards", "big"); }
  };
  function applyLook() {
    document.documentElement.dataset.theme = S.theme;
    document.documentElement.dataset.cards = S.cards;
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.content = S.theme === "light" ? "#f4f5f9" : "#0b0d12";
    const lb = document.getElementById("langBtn");
    if (lb) lb.textContent = I.lang === "ru" ? "RU" : "UZ";
  }

  /* ---------- Yordamchilar ---------- */
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const uniq = (a) => [...new Set(a)];
  const cmpText = (a, b) => String(a).localeCompare(String(b), I.lang);
  const firstSrc = (m) => (m.episodes && m.episodes[0]) || m;
  const epKey = (m, n) => m.id + "~" + n;
  const lastEp = (m) => store.get("animefan.lastep." + m.id, 1);
  const progressOf = (m) => store.get("animefan.pct." + (m.episodes ? epKey(m, lastEp(m)) : m.id), 0);
  const epCount = (m) => (m.episodes ? m.episodes.length : 1);
  // Rus tilidagi ovozi bor anime: oddiy anime, yoki subtitrli bo'lsa-yu rasmiy ruscha ovozli qismi bor (ruAudio).
  // Ikkinchisi ikkala bo'limda ham ko'rinadi: «Anime — rus tilida» va «Subtitrli».
  const ruVoice = (m) => !m.sub || !!m.ruAudio;
  // «Rus tilida» bo'limidan bosilganda subtitrli animening ruscha ovozli qismi ochiladi
  const ruHref = (m) => {
    const i = m.sub && m.ruAudio && m.episodes ? m.episodes.findIndex((e) => e.ruAudio !== false) : -1;
    return "#/watch/" + m.id + (i > 0 ? "/" + (i + 1) : "");
  };
  const ruLang = (m) => (m.sub && m.ruAudio ? "Rus tilida" : m.lang);
  const titleOf = (m) => I.title(m);
  const typeOne = (k) => t("type." + k);
  const typeMany = (k) => t("types." + k);
  const seasonName = (k) => t("season." + k);
  const genreLink = (g) => `<a href="#/katalog?janr=${encodeURIComponent(g)}">${esc(I.w(g))}</a>`;

  ALL.forEach((m) => {
    const id = ytId(firstSrc(m).youtube);
    if (!m.poster && id) m.poster = "https://i.ytimg.com/vi/" + id + "/hqdefault.jpg";
    if (!m.banner && id) m.banner = "https://i.ytimg.com/vi/" + id + "/maxresdefault.jpg";
    m.genres = m.genres || [];
  });

  // Bolalar rejimi yoqilgan bo'lsa — 16+ va 18+ yashiriladi
  let M = [], ALL_GENRES = [], ALL_YEARS = [], ALL_LANGS = [];
  function rebuild() {
    M = S.kids ? ALL.filter((m) => AGES.indexOf(m.age) < 3) : ALL.slice();
    ALL_GENRES = uniq(M.flatMap((m) => m.genres)).sort((a, b) => cmpText(I.w(a), I.w(b)));
    ALL_YEARS = uniq(M.map((m) => m.year).filter(Boolean)).sort((a, b) => b - a);
    ALL_LANGS = uniq(M.map((m) => m.lang).filter(Boolean));
  }

  window.retryImg = (img) => {
    if (img.dataset.fb && img.src !== img.dataset.fb) { img.src = img.dataset.fb; return; }
    const n = +(img.dataset.retry || 0);
    if (n >= 2) { img.remove(); return; }
    img.dataset.retry = n + 1;
    const src = img.src;
    setTimeout(() => { img.src = ""; img.src = src; }, 1500 * (n + 1));
  };

  /* ---------- Ro'yxatlar, sevimlilar, tarix ---------- */
  const lists = () => store.get("animefan.lists", {});
  const favs = () => store.get("animefan.favs", {});
  const listOf = (id) => lists()[id] || "";
  const isFav = (id) => !!favs()[id];
  function setList(id, status) { const l = lists(); if (status) l[id] = status; else delete l[id]; store.set("animefan.lists", l); }
  function toggleFav(id) { const f = favs(); if (f[id]) delete f[id]; else f[id] = 1; store.set("animefan.favs", f); return !!f[id]; }
  const history = () => store.get("animefan.history", []);
  function addHistory(id, ep) {
    const h = history().filter((x) => x.id !== id);
    h.unshift({ id, ep, at: Date.now() });
    store.set("animefan.history", h.slice(0, 60));
  }
  function ago(ts) {
    const min = Math.floor((Date.now() - ts) / 60000);
    if (min < 1) return t("ago.now");
    if (min < 60) return t("ago.min", { n: min });
    if (min < 1440) return t("ago.hour", { n: Math.floor(min / 60) });
    return t("ago.day", { n: Math.floor(min / 1440) });
  }

  /* ---------- Kichik xabar ---------- */
  let toastTimer;
  function toast(text) {
    let el = document.querySelector(".site-toast");
    if (!el) { el = document.createElement("div"); el.className = "site-toast"; document.body.appendChild(el); }
    el.textContent = text;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 2000);
  }

  /* ---------- Modal oyna ---------- */
  function openModal(className, render, onClick) {
    document.querySelector(".modal")?.remove();
    const box = document.createElement("div");
    box.className = "modal";
    box.innerHTML = `<div class="modal-card ${className}" role="dialog" aria-modal="true"></div>`;
    const card = box.firstElementChild;
    const draw = () => (card.innerHTML = `<button class="modal-x" data-close aria-label="${t("close")}">×</button>` + render());
    draw();
    document.body.appendChild(box);
    document.body.style.overflow = "hidden";
    const close = () => { box.remove(); document.body.style.overflow = ""; document.removeEventListener("keydown", onEsc); };
    const onEsc = (e) => { if (e.key === "Escape") close(); };
    document.addEventListener("keydown", onEsc);
    box.addEventListener("click", (e) => {
      if (e.target === box || e.target.closest("[data-close]")) { close(); return; }
      if (onClick) onClick(e, draw, close);
    });
    card.querySelector("[data-close]").focus();
    return { draw, close };
  }

  /* ---------- Donat ---------- */
  const D = (window.SITE_CONFIG && window.SITE_CONFIG.donate) || {};
  const donateLinks = (D.links || []).filter((l) => l && /^https:\/\//i.test(l.url || ""));
  const donateCard = String(D.card || "").trim();
  const isLocal = /^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname);
  const donateReady = donateLinks.length > 0 || !!donateCard;
  const donateOn = donateReady || isLocal;
  document.querySelectorAll(".donate-only").forEach((el) => (el.hidden = !donateOn));

  function openDonate() {
    const title = I.lang === "ru" ? t("donate.title") : D.title || t("donate.title");
    const text = I.lang === "ru" ? t("donate.text") : D.text || t("donate.text");
    openModal("donate-modal", () => `
      <div class="modal-heart">❤</div>
      <h2>${esc(title)}</h2>
      <p>${esc(text)}</p>
      ${donateReady ? `
        <div class="donate-links">
          ${donateLinks.map((l) => `<a class="btn btn-primary" href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.name || t("donate.pay"))}</a>`).join("")}
        </div>
        ${donateCard ? `
          <div class="donate-card">
            <div><small>${t("donate.card")}</small><b>${esc(donateCard)}</b>${D.cardOwner ? `<small>${esc(D.cardOwner)}</small>` : ""}</div>
            <button class="btn btn-ghost" data-copy>${t("donate.copy")}</button>
          </div>` : ""}
      ` : `<div class="donate-setup">${t("donate.setup")}</div>`}`,
    (e) => {
      const copy = e.target.closest("[data-copy]");
      if (copy && navigator.clipboard) {
        navigator.clipboard.writeText(donateCard.replace(/\s+/g, "")).then(() => {
          copy.textContent = t("donate.copied");
          setTimeout(() => (copy.textContent = t("donate.copy")), 1800);
        }, () => {});
      }
    });
  }

  /* ---------- Reklama joyi ---------- */
  const ADS = (window.SITE_CONFIG && window.SITE_CONFIG.ads) || {};
  function adSlot(place) {
    const b = (ADS.banners || []).find((x) => x && x.image && (!x.place || x.place === place || x.place === "all"));
    if (b) {
      const link = /^https:\/\//i.test(b.link || "") ? b.link : "";
      const img = `<img src="${esc(b.image)}" alt="${esc(b.alt || t("ad.label"))}" loading="lazy">`;
      return `<div class="ad-wrap"><small class="ad-note">${t("ad.label")}</small>${link ? `<a class="ad-banner" href="${esc(link)}" target="_blank" rel="noopener sponsored">${img}</a>` : `<div class="ad-banner">${img}</div>`}</div>`;
    }
    if (!ADS.phone) return "";
    return `
      <div class="ad-wrap">
        <div class="ad-slot">
          <span class="ad-badge">${t("ad.label")}</span>
          <a class="ad-main" href="#/reklama">
            <span class="ad-ico" aria-hidden="true">📢</span>
            <span class="ad-body"><b>${t("ad.title")}</b><small>${t("ad.text")}</small><em>${t("ad.more")}</em></span>
          </a>
          ${phoneLink("ad-phone")}
        </div>
      </div>`;
  }
  const PHONE_ICON = '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path fill="currentColor" d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.02-.24c1.12.37 2.33.57 3.57.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1.02l-2.2 2.2z"/></svg>';
  function phoneLink(cls) {
    if (!ADS.phone) return "";
    return `<a class="${cls}" href="tel:${esc(String(ADS.phone).replace(/[^\d+]/g, ""))}">${PHONE_ICON}${esc(ADS.phone)}</a>`;
  }

  /* ---------- Statistika yordamchilari ---------- */
  const ST = window.AnimeFanStats || { enabled: false, pageview() {}, movieViews: async () => null, topViews: async () => [], lastDays: async () => [] };
  const fmtNum = (n) => String(Math.round(Number(n) || 0)).replace(/\B(?=(\d{3})+(?!\d))/g, " ");
  const tile = (value, label) => `<div class="st-tile"><b>${value}</b><span>${label}</span></div>`;
  const sumOf = (rows, key, last) => rows.slice(-last).reduce((s, r) => s + r[key], 0);
  document.querySelectorAll("[data-stats-link]").forEach((el) => (el.hidden = !ST.enabled));

  /* ---------- Telegram kanal ---------- */
  const TG_CHANNEL = String((window.SITE_CONFIG && window.SITE_CONFIG.telegram && window.SITE_CONFIG.telegram.channel) || "")
    .trim().replace(/^https?:\/\/t\.me\//i, "").replace(/^@/, "");
  const TG_URL = /^[A-Za-z0-9_]{4,64}$/.test(TG_CHANNEL) ? "https://t.me/" + TG_CHANNEL : "";
  document.querySelectorAll("[data-tg-link]").forEach((el) => { el.hidden = !TG_URL; if (TG_URL) el.href = TG_URL; });
  function tgCta() {
    if (!TG_URL) return "";
    return `
      <section class="section">
        <a class="tg-cta" href="${TG_URL}" target="_blank" rel="noopener">
          <span class="tg-cta-ico">${TG_ICON.replace('width="18" height="18"', 'width="34" height="34"')}</span>
          <span class="tg-cta-body"><b>${t("tg.title")}</b><small>${t("tg.text")}</small></span>
          <span class="tg-cta-btn">${t("tg.btn")} · @${esc(TG_CHANNEL)}</span>
        </a>
      </section>`;
  }

  /* ---------- Sozlamalar oynasi ---------- */
  function openSettings() {
    const seg = (key, cur, opts) => `<div class="seg">${opts.map(([v, label]) => `<button type="button" class="${cur === v ? "on" : ""}" data-set="${key}" data-v="${v}">${label}</button>`).join("")}</div>`;
    const sw = (key, on) => `<button type="button" class="switch${on ? " on" : ""}" role="switch" aria-checked="${on}" data-set="${key}" data-v="${on ? "0" : "1"}"><i></i></button>`;
    openModal("settings-modal", () => `
      <h2>⚙ ${t("set.title")}</h2>
      <div class="set-row"><div class="set-label">${t("set.lang")}</div>${seg("lang", I.lang, [["uz", "O'zbekcha"], ["ru", "Русский"]])}</div>
      <div class="set-row"><div class="set-label">${t("set.theme")}</div>${seg("theme", S.theme, [["dark", t("set.theme.dark")], ["light", t("set.theme.light")]])}</div>
      <div class="set-row"><div class="set-label">${t("set.cards")}</div>${seg("cards", S.cards, [["big", t("set.cards.big")], ["small", t("set.cards.small")]])}</div>
      <div class="set-row"><div class="set-label">${t("set.kids")}<small>${t("set.kids.hint")}</small></div>${sw("kids", S.kids)}</div>
      <div class="set-row"><div class="set-label">${t("set.autonext")}<small>${t("set.autonext.hint")}</small></div>${sw("autonext", S.autonext)}</div>
      <div class="set-row"><div class="set-label">${t("set.skipop")}<small>${t("set.skipop.hint")}</small></div>${sw("skipop", store.get("animefan.skipop", false))}</div>
      <div class="set-row"><div class="set-label">${t("set.data")}</div><button type="button" class="btn btn-ghost" data-set="clearHistory">${t("set.clearHistory")}</button></div>`,
    (e, draw) => {
      const b = e.target.closest("[data-set]");
      if (!b) return;
      const key = b.dataset.set, v = b.dataset.v;
      if (key === "lang") I.setLang(v);
      else if (key === "theme") store.set("animefan.theme", v);
      else if (key === "cards") store.set("animefan.cards", v);
      else if (key === "kids") { store.set("animefan.kids", v === "1"); rebuild(); renderMegaMenu(); }
      else if (key === "autonext") store.set("animefan.autonext", v === "1");
      else if (key === "skipop") store.set("animefan.skipop", v === "1");
      else if (key === "clearHistory") { store.set("animefan.history", []); toast(t("set.cleared")); }
      applyLook();
      draw();
      if (key !== "lang" && key !== "autonext" && key !== "skipop" && key !== "clearHistory") rerender();
    });
  }

  /* ---------- Ro'yxatdan o'tish / kirish ---------- */
  const ACC = window.AnimeFanAccount || { enabled: false, user: null, ready: true };
  const USER_ICON = '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path fill="currentColor" d="M12 12a5 5 0 1 0 0-10 5 5 0 0 0 0 10zm0 2c-3.33 0-10 1.67-10 5v3h20v-3c0-3.33-6.67-5-10-5z"/></svg>';
  const GOOGLE_ICON = '<svg viewBox="0 0 48 48" width="20" height="20" aria-hidden="true"><path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.9 1.2 8 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z"/><path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.9 1.2 8 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z"/><path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z"/></svg>';
  function userAvatar(u, size) {
    if (u.photo) return `<img class="acc-ava" src="${esc(u.photo)}" alt="" width="${size}" height="${size}" referrerpolicy="no-referrer">`;
    let h = 0;
    for (const ch of String(u.name)) h = (h * 31 + ch.codePointAt(0)) % 360;
    return `<span class="acc-ava" style="background:hsl(${h} 60% 45%);width:${size}px;height:${size}px;font-size:${Math.round(size * 0.45)}px">${esc((String(u.name).trim()[0] || "?").toUpperCase())}</span>`;
  }
  function drawAccountBtn() {
    const btn = document.getElementById("accBtn");
    if (!btn) return;
    const u = ACC.user;
    btn.classList.toggle("on", !!u);
    btn.innerHTML = u ? userAvatar(u, 26) + `<span class="acc-label">${esc(u.name)}</span>` : USER_ICON + `<span class="acc-label">${t("acc.login")}</span>`;
    btn.title = u ? u.name : t("acc.login");
    btn.setAttribute("aria-label", btn.title);
  }
  let accUid = null;
  document.addEventListener("accountchange", () => {
    drawAccountBtn();
    const uid = ACC.user ? ACC.user.uid : null;
    if (uid === accUid) return;
    accUid = uid;
    if (!/^#\/watch\//.test(location.hash)) rerender(); // video ochiq bo'lsa to'xtatib qo'ymaymiz
  });

  const AUTH_ERR = {
    "auth/invalid-email": "acc.err.email", "auth/missing-email": "acc.err.email",
    "auth/email-already-in-use": "acc.err.exists", "auth/credential-already-in-use": "acc.err.exists",
    "auth/weak-password": "acc.err.weak", "auth/missing-password": "acc.err.weak",
    "auth/invalid-credential": "acc.err.wrong", "auth/invalid-login-credentials": "acc.err.wrong",
    "auth/wrong-password": "acc.err.wrong", "auth/user-not-found": "acc.err.wrong",
    "auth/too-many-requests": "acc.err.many",
    "auth/popup-closed-by-user": "acc.err.closed", "auth/cancelled-popup-request": "acc.err.closed",
    "auth/popup-blocked": "acc.err.popup", "auth/network-request-failed": "acc.err.net",
    "auth/operation-not-allowed": "acc.err.off", "auth/admin-restricted-operation": "acc.err.off", "auth/unauthorized-domain": "acc.err.off"
  };
  const authErr = (e) => t(AUTH_ERR[e && e.code] || "acc.err.other");
  const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  function openAccount(startTab) {
    let tab = startTab || "login";
    let busy = false;
    const { close } = openModal("acc-modal", () => {
      const u = ACC.user;
      if (!ACC.enabled) return `<h2>${t("acc.title")}</h2><p class="acc-note">${t("acc.disabled")}</p>`;
      if (u) return `
        <div class="acc-me">
          ${userAvatar(u, 64)}
          <h2>${esc(u.name)}</h2>
          ${u.email ? `<small>${esc(u.email)}</small>` : ""}
        </div>
        <p class="acc-note">✅ ${t("acc.synced")}</p>
        <div class="acc-actions">
          <a class="btn btn-primary" href="#/royxat" data-close>${t("nav.mylist")}</a>
          <button type="button" class="btn btn-ghost" data-acc="logout">${t("acc.logout")}</button>
        </div>`;
      const reg = tab === "register";
      return `
        <h2>${reg ? t("acc.registerTitle") : t("acc.loginTitle")}</h2>
        <ul class="acc-perks"><li>${t("acc.perk1")}</li><li>${t("acc.perk2")}</li><li>${t("acc.perk3")}</li></ul>
        <div class="seg acc-tabs" role="tablist">
          <button type="button" role="tab" aria-selected="${!reg}" class="${reg ? "" : "on"}" data-acc-tab="login">${t("acc.login")}</button>
          <button type="button" role="tab" aria-selected="${reg}" class="${reg ? "on" : ""}" data-acc-tab="register">${t("acc.register")}</button>
        </div>
        <button type="button" class="btn acc-google" data-acc="google">${GOOGLE_ICON}<span>${t("acc.google")}</span></button>
        <div class="acc-or"><span>${t("acc.or")}</span></div>
        <form class="acc-form" novalidate>
          ${reg ? `<input name="aname" maxlength="40" placeholder="${t("acc.name")}" autocomplete="nickname">` : ""}
          <input name="aemail" type="email" placeholder="${t("acc.email")}" autocomplete="email">
          <input name="apass" type="password" placeholder="${t("acc.password")}" autocomplete="${reg ? "new-password" : "current-password"}">
          <p class="acc-msg" data-acc-msg role="alert"></p>
          <button class="btn btn-primary" type="submit">${reg ? t("acc.register") : t("acc.login")}</button>
          ${reg ? "" : `<button type="button" class="acc-link" data-acc="reset">${t("acc.forgot")}</button>`}
        </form>`;
    }, async (e, draw) => {
      const tb = e.target.closest("[data-acc-tab]");
      if (tb) { tab = tb.dataset.accTab; draw(); return; }
      const a = e.target.closest("[data-acc]");
      if (!a) return;
      const act = a.dataset.acc;
      if (act === "google") { if (await run(() => ACC.withGoogle())) done(t("acc.welcome")); }
      else if (act === "logout") { if (await run(() => ACC.logout())) done(t("acc.bye")); }
      else if (act === "reset") {
        const email = card.querySelector("[name=aemail]").value.trim();
        if (!EMAIL_RE.test(email)) { say(t("acc.err.email")); return; }
        if (await run(() => ACC.resetPassword(email))) say(t("acc.resetSent"), true);
      }
    });
    const card = document.querySelector(".modal-card.acc-modal");
    const say = (msg, ok) => { const el = card.querySelector("[data-acc-msg]"); if (!el) { toast(msg); return; } el.textContent = msg; el.classList.toggle("ok", !!ok); };
    const done = (msg) => { close(); toast(msg); };
    async function run(fn) {
      if (busy) return false;
      busy = true; card.classList.add("busy"); say("");
      try { await fn(); return true; }
      catch (err) { say(authErr(err)); return false; }
      finally { busy = false; card.classList.remove("busy"); }
    }
    card.addEventListener("submit", async (e) => {
      e.preventDefault();
      const f = e.target.elements;
      const email = f.aemail.value.trim(), pass = f.apass.value;
      const name = f.aname ? f.aname.value.trim() : "";
      if (f.aname && (name.length < 2 || /(https?:\/\/|www\.)/i.test(name))) { say(t("acc.err.name")); f.aname.focus(); return; }
      if (!EMAIL_RE.test(email)) { say(t("acc.err.email")); f.aemail.focus(); return; }
      if (pass.length < 6) { say(t("acc.err.weak")); f.apass.focus(); return; }
      const ok = await run(() => (f.aname ? ACC.register(name, email, pass) : ACC.login(email, pass)));
      if (ok) done(t("acc.welcome"));
    });
  }

  /* ---------- Ilova (PWA): Chrome / Safari orqali o'rnatish ---------- */
  const isStandalone = () => matchMedia("(display-mode: standalone)").matches || navigator.standalone === true;
  const isIOS = /iPhone|iPad|iPod/i.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  async function installApp() {
    const p = window.__installPrompt;
    if (!p) {
      // Brauzer o'zi taklif qilmasa — qo'lda o'rnatish yo'riqnomasini ko'rsatamiz
      if (location.hash.startsWith("#/ilova")) {
        const step = app.querySelector(".app-step.on") || app.querySelector(".app-step");
        if (step) { step.scrollIntoView({ behavior: "smooth", block: "center" }); step.classList.add("flash"); setTimeout(() => step.classList.remove("flash"), 1600); }
      } else location.hash = "#/ilova";
      return;
    }
    p.prompt();
    const r = await p.userChoice.catch(() => null);
    window.__installPrompt = null;
    if (r && r.outcome === "accepted") appInstalled();
  }
  function appInstalled() {
    toast(t("app.installed"));
    document.querySelectorAll(".app-banner-wrap").forEach((el) => el.remove());
  }
  window.addEventListener("appinstalled", () => { window.__installPrompt = null; appInstalled(); });
  function appBanner() {
    if (isStandalone() || store.get("animefan.appbanner.hide", false)) return "";
    return `
      <section class="section app-banner-wrap">
        <div class="app-banner">
          <img src="img/app/icon-192.png" alt="" width="52" height="52">
          <div class="app-banner-body"><b>${t("app.bannerTitle")}</b><small>${t("app.bannerText")}</small></div>
          <button type="button" class="btn btn-primary" data-install>📲 ${t("app.install")}</button>
          <button type="button" class="app-banner-x" data-app-hide aria-label="${t("close")}" title="${t("close")}">×</button>
        </div>
      </section>`;
  }
  function renderAppPage() {
    document.title = t("app.title") + " — AnimeFan";
    const installed = isStandalone();
    app.innerHTML = `
      <section class="section app-page">
        <div class="app-hero">
          <img src="img/app/icon-512.png" alt="" width="112" height="112">
          <div>
            <h1>${t("app.title")}</h1>
            <p>${t("app.sub")}</p>
            ${installed ? `<p class="app-ok">✅ ${t("app.already")}</p>` : `<button type="button" class="btn btn-primary" data-install>📲 ${t("app.install")}</button>`}
          </div>
        </div>
        <ul class="acc-perks app-perks"><li>${t("app.perk1")}</li><li>${t("app.perk2")}</li><li>${t("app.perk3")}</li></ul>
        <div class="app-steps">
          <div class="app-step${isIOS ? "" : " on"}"><h3>🤖 ${t("app.android")}</h3><ol>${t("app.androidSteps")}</ol></div>
          <div class="app-step${isIOS ? " on" : ""}"><h3>🍏 ${t("app.ios")}</h3><ol>${t("app.iosSteps")}</ol></div>
          <div class="app-step"><h3>💻 ${t("app.pc")}</h3><ol>${t("app.pcSteps")}</ol></div>
        </div>
        <p class="app-note">${t("app.note")}</p>
      </section>`;
  }

  /* ---------- Ko'p beriladigan savollar (FAQ) ----------
     Har bir savol: k — kalit, q — [o'zbekcha, ruscha], a — [o'zbekcha, ruscha].
     Javobda {tg} — Telegram kanal havolasiga, {app} — "Ilova" sahifasiga aylanadi. */
  const FAQ = [
    { k: "eps",
      q: ["Nega bu animening qolgan qismlari yo'q?", "Почему здесь нет остальных серий?"],
      a: ["Saytdagi barcha videolar anime egalarining <b>rasmiy YouTube kanallaridan</b> olinadi (Crunchyroll, WAKANIM, Gundam va boshqalar). Ular ko'pincha bepul faqat 1–3-qismni joylaydi, qolgan qismlarni esa pullik saytlarda ko'rsatadi. Biz o'g'irlangan videolarni qo'ymaymiz — shuning uchun saytda faqat rasmiy kanal bepul bergan qismlar bor.",
          "Все видео на сайте берутся с <b>официальных YouTube-каналов</b> правообладателей (Crunchyroll, WAKANIM, Gundam и другие). Обычно они бесплатно выкладывают только 1–3 серии, а остальные показывают на платных сервисах. Мы не размещаем пиратские видео — поэтому на сайте есть только те серии, которые официальный канал выложил бесплатно."] },
    { k: "when",
      q: ["Qolgan qismlar qachon qo'shiladi?", "Когда добавят остальные серии?"],
      a: ["Rasmiy kanal yangi qismni bepul joylashi bilan saytga qo'shamiz. Ba'zi animelar uchun bu umuman bo'lmasligi ham mumkin — bu kanal egasining qarori. Yangi qismlar haqida {tg} xabar beramiz.",
          "Как только официальный канал бесплатно выложит новую серию, мы сразу её добавим. Для некоторых аниме этого может и не случиться — это решение владельца канала. О новых сериях сообщаем {tg}."] },
    { k: "source",
      q: ["Videolar qayerdan olingan? Bu qonuniymi?", "Откуда видео? Это законно?"],
      a: ["Ha, qonuniy. Biz videolarni o'zimiz yuklamaymiz va saqlamaymiz: ular YouTube pleyeri orqali to'g'ridan-to'g'ri rasmiy kanallardan ko'rsatiladi. Videolarning mualliflik huquqi ularning egalariga tegishli.",
          "Да, законно. Мы не загружаем и не храним видео: они показываются через плеер YouTube прямо с официальных каналов. Авторские права на видео принадлежат их владельцам."] },
    { k: "sub",
      q: ["Nega ba'zi animelar yaponcha ovozda?", "Почему некоторые аниме на японском?"],
      a: ["Agar anime uchun rasmiy ruscha ovoz bo'lmasa, uni yaponcha asl ovozda, <b>rasmiy ruscha subtitr</b> bilan qo'yamiz. Bunday animelar alohida «💬 Subtitrli» bo'limida turadi va kartochkasida <b>SUB</b> belgisi bor. Ruscha ovozli animelar — «Anime» bo'limida.",
          "Если у аниме нет официальной русской озвучки, мы добавляем его с японской озвучкой и <b>официальными русскими субтитрами</b>. Такие аниме находятся в отдельном разделе «💬 С субтитрами», на их карточках есть значок <b>SUB</b>. Аниме с русской озвучкой — в разделе «Аниме»."] },
    { k: "cc",
      q: ["Subtitr chiqmayapti. Nima qilay?", "Не видно субтитров. Что делать?"],
      a: ["Video ostidagi <b>«RU sub»</b> tugmasini bosing — u subtitrni yoqadi va o'chiradi. Ba'zi animelarda subtitr videoning o'ziga yozilgan: ularda bu tugma bo'lmaydi, subtitr esa doim ko'rinib turadi.",
          "Нажмите кнопку <b>«RU sub»</b> под видео — она включает и выключает субтитры. В некоторых аниме субтитры вшиты в само видео: там этой кнопки нет, а субтитры видны всегда."] },
    { k: "voice",
      q: ["Video boshqa tilda gapiryapti. Ruscha ovozni qanday yoqaman?", "Видео не на русском. Как включить русскую озвучку?"],
      a: ["Ba'zi animelar rasmiy kanalda bir nechta tilda chiqqan, ular orasida <b>rasmiy ruscha ovoz</b> ham bor, lekin YouTube asl (inglizcha yoki yaponcha) ovozni yoqadi. Video ostidagi <b>«⚙ Ovozni tanlash»</b> tugmasini bosing, video ustida chiqqan <b>⚙</b> → <b>«Звуковая дорожка»</b> → <b>«Русский»</b> ni tanlang va <b>«✅ Tayyor»</b> ni bosing. Buni bir marta qilish kifoya — keyingi videolarda ruscha ovoz o'zi yoqiladi.",
          "Некоторые аниме на официальном канале выложены сразу на нескольких языках, среди них есть и <b>официальная русская озвучка</b>, но YouTube включает оригинальную (английскую или японскую) дорожку. Нажмите под видео <b>«⚙ Выбрать озвучку»</b>, затем на видео <b>⚙</b> → <b>«Звуковая дорожка»</b> → <b>«Русский»</b> и <b>«✅ Готово»</b>. Достаточно сделать это один раз — дальше русская озвучка будет включаться сама."] },
    { k: "uzbek",
      q: ["Nega o'zbek tilida emas?", "Почему нет на узбекском?"],
      a: ["YouTube'da anime egalari ruxsat bergan rasmiy o'zbekcha ovoz hozircha yo'q. Internetdagi o'zbekcha animelar ko'pincha ruxsatsiz joylangan bo'ladi va tez o'chirib yuboriladi. Rasmiy o'zbekcha ovozli anime paydo bo'lishi bilan birinchi bo'lib qo'shamiz.",
          "Официальной узбекской озвучки аниме с разрешения правообладателей на YouTube пока нет. Узбекские версии в интернете обычно выложены без разрешения и быстро удаляются. Как только появится официальная озвучка, мы добавим её первыми."] },
    { k: "notopen",
      q: ["Video ochilmayapti yoki «video mavjud emas» deb chiqyapti", "Видео не открывается или пишет «видео недоступно»"],
      a: ["1) Sahifani yangilang. 2) Internetni tekshiring; VPN yoqilgan bo'lsa, o'chirib ko'ring. 3) Ba'zan kanal egasi videoni o'chiradi yoki boshqa saytlarda ko'rsatishni taqiqlaydi — bunda «Asl manbada ochish» tugmasi orqali YouTube'ning o'zida ko'rishingiz mumkin. Bunday video haqida {tg} yozsangiz, tezda tuzatamiz.",
          "1) Обновите страницу. 2) Проверьте интернет; если включён VPN — попробуйте его выключить. 3) Иногда владелец канала удаляет видео или запрещает показ на других сайтах — тогда его можно посмотреть на самом YouTube через кнопку «Открыть в источнике». Напишите нам о таком видео {tg}, и мы быстро всё исправим."] },
    { k: "ads",
      q: ["Video oldidan reklama chiqyapti. Uni olib tashlab bo'ladimi?", "Перед видео показывается реклама. Можно её убрать?"],
      a: ["Bu reklamani YouTube o'zi ko'rsatadi va undan tushgan pul video egasiga boradi — shu evaziga ular animeni bepul ko'rsatadi. Biz uni o'chira olmaymiz.",
          "Эту рекламу показывает сам YouTube, и доход от неё получает владелец видео — благодаря этому аниме доступно бесплатно. Убрать её мы не можем."] },
    { k: "skipop",
      q: ["Openingni qanday o'tkazib yuboraman?", "Как пропустить опенинг?"],
      a: ["Opening boshlanganda video ostida <b>«⏭ Openingni o'tkazib yuborish»</b> tugmasi chiqadi. ⚙ Sozlamalarda «Openingni avtomatik o'tkazish»ni yoqsangiz, tugmani bosish ham shart emas. Bu tugma opening vaqti aniq tekshirilgan animelarda bor.",
          "Когда начинается опенинг, под видео появляется кнопка <b>«⏭ Пропустить опенинг»</b>. Если в ⚙ Настройках включить «Автоматически пропускать опенинг», нажимать её даже не нужно. Кнопка есть в аниме, где время опенинга точно проверено."] },
    { k: "download",
      q: ["Animeni yuklab olsa bo'ladimi?", "Можно ли скачать аниме?"],
      a: ["Yo'q. Videolar YouTube'dagi rasmiy kanallarda turadi va ularni faqat internet orqali ko'rish mumkin.",
          "Нет. Видео находятся на официальных каналах YouTube, и смотреть их можно только онлайн."] },
    { k: "resume",
      q: ["To'xtagan joyimdan davom etsa bo'ladimi?", "Можно продолжить с того места, где я остановился?"],
      a: ["Ha. Sayt qaysi qismda va qayerda to'xtaganingizni eslab qoladi — bosh sahifadagi «Davom ettirish» qatorida chiqadi. Yoqqan animelarni ♥ bosib sevimlilarga yoki «Mening ro'yxatim»ga qo'shishingiz ham mumkin.",
          "Да. Сайт запоминает, на какой серии и на каком месте вы остановились, — это видно в разделе «Продолжить просмотр» на главной. Понравившиеся аниме можно добавить в избранное ♥ или в «Мой список»."] },
    { k: "app",
      q: ["Telefonga ilova bormi?", "Есть ли приложение для телефона?"],
      a: ["Ha, bepul. Saytni telefonga ilova sifatida o'rnatish mumkin — Play Market yoki App Store kerak emas. Qanday qilish kerakligi {app} sahifasida yozilgan.",
          "Да, бесплатно. Сайт можно установить на телефон как приложение — без Play Market и App Store. Как это сделать, написано на странице {app}."] },
    { k: "request",
      q: ["O'zim xohlagan animeni qo'shishni so'rasam bo'ladimi?", "Можно попросить добавить аниме?"],
      a: ["Ha! {tg} yozing. Agar o'sha anime rasmiy kanalda ruscha ovoz yoki ruscha subtitr bilan bepul bo'lsa, albatta qo'shamiz.",
          "Да! Напишите нам {tg}. Если это аниме бесплатно доступно на официальном канале с русской озвучкой или субтитрами, обязательно добавим."] },
    { k: "free",
      q: ["Sayt pullikmi?", "Сайт платный?"],
      a: ["Yo'q, sayt butunlay bepul va ro'yxatdan o'tish shart emas.", "Нет, сайт полностью бесплатный, регистрация не обязательна."] },
    { k: "kids",
      q: ["Bolalarim ham ko'rsa bo'ladimi?", "Можно ли смотреть детям?"],
      a: ["Har bir animeda yosh chegarasi (6+, 12+, 16+…) yozilgan. ⚙ Sozlamalarda «Bolalar rejimi»ni yoqsangiz, 16+ va 18+ animelar saytdan yashiriladi.",
          "У каждого аниме указано возрастное ограничение (6+, 12+, 16+…). Если в ⚙ Настройках включить «Детский режим», аниме 16+ и 18+ будут скрыты."] },
    { k: "new",
      q: ["Yangi anime qo'shilganini qanday bilaman?", "Как узнать о новых аниме?"],
      a: ["{tg} obuna bo'ling — har bir yangi anime va yangi qism u yerda avtomatik e'lon qilinadi.", "Подпишитесь {tg} — о каждом новом аниме и новой серии там сообщается автоматически."] }
  ];
  const faqText = (s) => s
    .replace("{tg}", TG_URL ? `<a href="${TG_URL}" target="_blank" rel="noopener">${I.lang === "ru" ? "в нашем Telegram-канале" : "Telegram kanalimizda"}</a>` : (I.lang === "ru" ? "в Telegram" : "Telegram'da"))
    .replace("{app}", `<a href="#/ilova">${t("app.link")}</a>`);
  const faqItem = (f, open) => `
    <details class="faq-item" data-faq="${f.k}"${open ? " open" : ""}>
      <summary>${esc(f.q[I.lang === "ru" ? 1 : 0])}</summary>
      <div class="faq-a">${faqText(f.a[I.lang === "ru" ? 1 : 0])}</div>
    </details>`;
  // Video sahifasining pastidagi qisqa savollar bloki (shu animega mosini birinchi qo'yamiz)
  function faqBlock(m) {
    const keys = (m.ruAudio ? ["voice"] : []).concat(["eps", "when", "source"], m.sub ? ["sub", "cc"] : ["uzbek"], ["notopen", "ads"]);
    if (window.OPENINGS) keys.push("skipop");
    const items = keys.map((k) => FAQ.find((f) => f.k === k)).filter(Boolean);
    return `
      <section class="faq-box" id="faqBox">
        <h3>❓ ${t("faq.title")}</h3>
        ${items.map((f) => faqItem(f, false)).join("")}
        <a class="faq-more" href="#/savollar">${t("faq.all")} →</a>
      </section>`;
  }
  function renderFaqPage() {
    document.title = t("faq.title") + " — AnimeFan";
    app.innerHTML = `
      <section class="section faq-page">
        <div class="section-head"><h2>❓ ${t("faq.title")}</h2></div>
        <p class="zone-sub">${t("faq.sub")}</p>
        ${FAQ.map((f, i) => faqItem(f, i === 0)).join("")}
      </section>`;
  }

  /* ---------- "Qaysi anime menga mos?" testi ---------- */
  // Har bir javob janrlarga ball beradi; ba'zilari cheklov qo'yadi (bolalar bilan — faqat 0+/6+, qo'rqinchlisiz — 18+ va Dahshat yo'q)
  const QUIZ = [
    { q: ["Bugun qanday kayfiyatdasiz?", "Какое у вас сегодня настроение?"], a: [
      [["😂 Kulgim kelyapti", "😂 Хочу посмеяться"], { "Komediya": 3, "Kundalik hayot": 1 }],
      [["⚔️ Hayajon va janglar", "⚔️ Хочу экшена"], { "Jangari": 3, "Sport": 2, "Sarguzasht": 1 }],
      [["🕵️ Sirli narsa", "🕵️ Что-то загадочное"], { "Mistika": 3, "Psixologik": 2, "Dahshat": 1 }],
      [["💕 Romantika", "💕 Романтика"], { "Romantika": 3, "Drama": 1 }],
      [["🍵 Sokin va iliq", "🍵 Спокойное и уютное"], { "Kundalik hayot": 3, "Komediya": 1, "Fantastika": 1 }]
    ] },
    { q: ["Qaysi dunyo sizga yoqadi?", "Какой мир вам ближе?"], a: [
      [["🧙 Sehrli dunyo", "🧙 Волшебный мир"], { "Fantastika": 2, "Isekai": 2 }],
      [["🏫 Maktab hayoti", "🏫 Школьная жизнь"], { "Maktab": 3 }],
      [["🚀 Kelajak va texnika", "🚀 Будущее и технологии"], { "Ilmiy-fantastika": 3 }],
      [["🗺️ Sarguzashtlar", "🗺️ Приключения"], { "Sarguzasht": 3 }]
    ] },
    { q: ["Kim bilan ko'rasiz?", "С кем будете смотреть?"], a: [
      [["🙋 Yolg'iz", "🙋 Один / одна"], {}],
      [["👫 Do'stlar bilan", "👫 С друзьями"], { "Komediya": 1, "Jangari": 1 }],
      [["👨‍👩‍👧 Oila va bolalar bilan", "👨‍👩‍👧 С семьёй и детьми"], { "Bolalar": 3 }, { kids: true }]
    ] },
    { q: ["Qo'rqinchli yoki shafqatsiz sahnalar bo'lsa-chi?", "А если будут страшные или жестокие сцены?"], a: [
      [["😎 Mayli, qo'rqmayman", "😎 Нормально, не боюсь"], { "Dahshat": 1, "Psixologik": 1 }],
      [["🙈 Yo'q, yengilroq bo'lsin", "🙈 Нет, лучше полегче"], {}, { soft: true }]
    ] },
    { q: ["Qancha vaqtingiz bor?", "Сколько у вас времени?"], a: [
      [["⏱️ 20–30 daqiqa", "⏱️ 20–30 минут"], {}, { short: true }],
      [["🍿 Butun kecha", "🍿 Весь вечер"], {}, { long: true }]
    ] }
  ];
  const qtr = (pair) => pair[I.lang === "ru" ? 1 : 0];
  function quizPick(answers) {
    const flags = {}, weights = {};
    answers.forEach((ai, qi) => {
      const [, w, f] = QUIZ[qi].a[ai];
      Object.entries(w).forEach(([g, v]) => (weights[g] = (weights[g] || 0) + v));
      Object.assign(flags, f || {});
    });
    const pool = M.filter((m) => m.type === "anime" && ruVoice(m))
      .filter((m) => !flags.kids || AGES.indexOf(m.age) <= 1)
      .filter((m) => !flags.soft || (m.age !== "18+" && !m.genres.includes("Dahshat")));
    return pool.map((m) => {
      let s = m.genres.reduce((sum, g) => sum + (weights[g] || 0), 0);
      const long = epCount(m) > 1 || (m.episodes || []).some((e) => /to'plam/.test(e.title || ""));
      if (flags.long && long) s += 2;
      if (flags.short && !long) s += 1;
      return { m, s: s + Math.random() * 0.3 }; // teng ball bo'lsa — har safar biroz boshqacha tartib
    }).sort((a, b) => b.s - a.s).slice(0, 3).map((x) => x.m);
  }
  function renderQuiz() {
    document.title = t("quiz.title") + " — AnimeFan";
    let step = 0;
    const answers = [];
    const draw = () => {
      if (step < QUIZ.length) {
        const cur = QUIZ[step];
        app.innerHTML = `
          <section class="section quiz">
            <div class="quiz-card">
              <div class="quiz-top"><span>🎯 ${t("quiz.title")}</span><small>${step + 1} / ${QUIZ.length}</small></div>
              <div class="quiz-bar"><i style="width:${(step / QUIZ.length) * 100}%"></i></div>
              <h2>${qtr(cur.q)}</h2>
              <div class="quiz-opts">${cur.a.map((a, i) => `<button type="button" class="quiz-opt" data-q="${i}">${qtr(a[0])}</button>`).join("")}</div>
              ${step ? `<button type="button" class="quiz-back" data-qback>← ${t("quiz.back")}</button>` : ""}
            </div>
          </section>`;
      } else {
        const picks = quizPick(answers);
        const top = picks[0];
        const shareText = top ? t("quiz.shareText", { t: titleOf(top) }) : t("quiz.title");
        const shareUrl = location.origin + "/#/test";
        app.innerHTML = `
          <section class="section quiz">
            <div class="quiz-card quiz-result">
              <div class="quiz-top"><span>🎯 ${t("quiz.title")}</span><small>${t("quiz.done")}</small></div>
              ${top ? `
                <p class="quiz-lead">${t("quiz.yours")}</p>
                ${animeCard(top)}
                ${picks.length > 1 ? `<h3>${t("quiz.also")}</h3><div class="quiz-more">${picks.slice(1).map((m) => card(m, "", true)).join("")}</div>` : ""}
              ` : `<p class="quiz-lead">${t("quiz.none")}</p>`}
              <div class="quiz-actions">
                ${top ? `<a class="btn btn-primary" href="#/watch/${top.id}">▶ ${t("watch.btn")}</a>` : ""}
                <a class="btn btn-ghost" href="https://t.me/share/url?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(shareText)}" target="_blank" rel="noopener">${TG_ICON} ${t("quiz.share")}</a>
                <button type="button" class="btn btn-ghost" data-qagain>↻ ${t("quiz.again")}</button>
              </div>
            </div>
          </section>`;
      }
      const box = app.querySelector(".quiz");
      box.addEventListener("click", (e) => {
        const o = e.target.closest("[data-q]");
        if (o) { answers[step] = +o.dataset.q; step++; draw(); window.scrollTo(0, 0); return; }
        if (e.target.closest("[data-qback]")) { step = Math.max(0, step - 1); answers.length = step; draw(); return; }
        if (e.target.closest("[data-qagain]")) { step = 0; answers.length = 0; draw(); window.scrollTo(0, 0); }
      });
    };
    draw();
  }
  const quizCta = () => `
      <section class="section">
        <a class="quiz-cta" href="#/test">
          <span class="quiz-cta-ico">🎯</span>
          <span class="quiz-cta-body"><b>${t("quiz.ctaTitle")}</b><small>${t("quiz.ctaText")}</small></span>
          <span class="btn btn-primary">${t("quiz.start")}</span>
        </a>
      </section>`;

  /* ---------- Janrlar menyusi ---------- */
  function renderMegaMenu() {
    const decades = uniq(ALL_YEARS.map((y) => Math.floor(y / 10) * 10)).sort((a, b) => b - a);
    const cnt = (g) => M.filter((m) => m.genres.includes(g)).length;
    ddPanel.innerHTML = `
      <div class="dd-inner">
        <div class="dd-col dd-genres">
          <h4>${t("nav.genres")}</h4>
          <div class="dd-links">${ALL_GENRES.map((g) => `<a href="#/katalog?janr=${encodeURIComponent(g)}">${esc(I.w(g))} <small>${cnt(g)}</small></a>`).join("")}</div>
        </div>
        <div class="dd-col">
          <h4>${t("menu.years")}</h4>
          <div class="dd-links">
            ${ALL_YEARS.slice(0, 8).map((y) => `<a href="#/katalog?yildan=${y}&yilgacha=${y}">${y}</a>`).join("")}
            ${decades.map((d) => `<a href="#/katalog?yildan=${d}&yilgacha=${d + 9}">${t("menu.decade", { d })}</a>`).join("")}
          </div>
        </div>
        <div class="dd-col">
          <h4>${t("menu.seasons")}</h4>
          <div class="dd-links">${SEASON_KEYS.map((k) => `<a href="#/katalog?fasl=${k}">${seasonName(k)}</a>`).join("")}</div>
          <h4>${t("menu.types")}</h4>
          <div class="dd-links">${TYPE_KEYS.map((k) => `<a href="#/${k}">${typeMany(k)}</a>`).join("")}</div>
          <h4>${t("menu.status")}</h4>
          <div class="dd-links">${STATUS_KEYS.map((k) => `<a href="#/katalog?holat=${k}">${t("status." + k)}</a>`).join("")}</div>
        </div>
      </div>`;
  }
  const closeDD = () => { ddPanel.hidden = true; document.querySelector("[data-dd]")?.setAttribute("aria-expanded", "false"); };

  /* ---------- Kartochkalar ---------- */
  function fmtLabel(m) {
    if (m.format === "Film") return epCount(m) > 1 && !m.versions ? t("film") + " · " + epCount(m) : t("film");
    return epCount(m) + (m.total && m.total > epCount(m) ? "/" + m.total : "") + " " + t("eps");
  }
  function subLine(m) {
    return [m.year ? m.year + (m.season ? " " + seasonName(m.season).toLowerCase() : "") : "", m.genres.slice(0, 2).map(I.w).join(", ")].filter(Boolean).join(" · ");
  }
  // ru = kartochka «Anime — rus tilida» bo'limida: subtitrli animening ruscha ovozli qismiga olib boradi
  function card(m, extra, ru) {
    const pct = progressOf(m);
    return `
      <a class="card" href="${ru ? ruHref(m) : "#/watch/" + m.id}">
        <div class="poster">
          ${m.poster ? `<img src="${m.poster}" alt="" loading="lazy" onerror="retryImg(this)">` : ""}
          <span class="tag">${typeOne(m.type)}</span>
          ${m.age ? `<span class="tag age">${esc(m.age)}</span>` : ""}
          <span class="tag eps">${fmtLabel(m)}</span>
          ${m.lang === "O'zbek tilida" ? '<span class="tag uz" title="O\'zbek tilida">UZ</span>' : ""}
          ${m.sub && !ru ? `<span class="tag sub" title="${esc(t("sub.tag"))}">SUB</span>` : ""}
          ${isFav(m.id) ? '<span class="tag fav">♥</span>' : ""}
          <div class="play-ico"><span><svg width="22" height="22" viewBox="0 0 24 24" fill="#fff"><path d="M8 5v14l11-7z"/></svg></span></div>
        </div>
        ${pct > 0.01 && pct < 0.98 ? `<div class="progress-mini"><i style="width:${pct * 100}%"></i></div>` : ""}
        <div class="card-body">
          <div class="card-title" title="${esc(titleOf(m))}">${esc(titleOf(m))}</div>
          <div class="card-sub">${extra ? esc(extra) : esc(subLine(m))}</div>
        </div>
      </a>`;
  }
  const section = (title, list, more) =>
    list.length ? `
      <section class="section">
        <div class="section-head"><h2>${title}</h2>${more ? `<a class="more" href="${more}">${t("home.all")}</a>` : ""}</div>
        <div class="row">${list.map((m) => card(m)).join("")}</div>
      </section>` : "";

  /* ---------- Bosh sahifa ---------- */
  function hero(m, list, cur) {
    const thumbs = list && list.length > 1 ? `
        <div class="hero-thumbs" role="tablist">
          ${list.map((x, k) => `<button type="button" class="hero-thumb${k === cur ? " on" : ""}" data-hero="${k}" role="tab" aria-selected="${k === cur}" title="${esc(titleOf(x))}" aria-label="${esc(titleOf(x))}">${x.poster ? `<img src="${x.poster}" alt="" loading="lazy" onerror="retryImg(this)">` : ""}</button>`).join("")}
        </div>` : "";
    return `
      <div class="hero${thumbs ? " hero-has-thumbs" : ""}">
        ${m.banner || m.poster ? `<img class="hero-bg" src="${m.banner || m.poster}" data-fb="${m.poster || ""}" alt="" onerror="retryImg(this)">` : ""}
        ${thumbs}
        <div class="hero-content">
          <div class="badges"><span class="badge">${typeOne(m.type)}</span>${m.age ? `<span class="badge ghost">${esc(m.age)}</span>` : ""}${ruLang(m) ? `<span class="badge ghost">${esc(I.w(ruLang(m)))}</span>` : ""}</div>
          <h1>${esc(titleOf(m))}</h1>
          ${I.subtitle(m) ? `<div class="hero-alt">${esc(I.subtitle(m))}</div>` : ""}
          <div class="meta">${m.year ? `<span>${m.year}</span>` : ""}${m.season ? `<span>${seasonName(m.season)}</span>` : ""}<span>${fmtLabel(m)}</span><span>${esc(m.genres.slice(0, 3).map(I.w).join(", "))}</span></div>
          <p>${esc(I.desc(m))}</p>
          <a class="btn btn-primary" href="${ruHref(m)}"><svg width="20" height="20" viewBox="0 0 24 24" fill="#fff"><path d="M8 5v14l11-7z"/></svg> ${t("watch.btn")}</a>
          <a class="btn btn-ghost" href="#/${m.type}">${typeMany(m.type)}</a>
        </div>
      </div>`;
  }

  // Banner har 8 soniyada keyingi animega o'tadi; pastdagi kichik rasmlar bilan tanlash mumkin
  let heroTimer = 0;
  function mountHeroCarousel(list, start) {
    clearInterval(heroTimer);
    const box = document.getElementById("heroBox");
    if (!box || list.length < 2) return;
    let cur = start;
    // Faqat katta rasm va matn almashadi; pastdagi kichik rasmlar qayta chizilmaydi (telefonda yengil)
    const show = (k) => {
      cur = (k + list.length) % list.length;
      const tmp = document.createElement("div");
      tmp.innerHTML = hero(list[cur]);
      const fresh = tmp.firstElementChild, old = box.querySelector(".hero");
      if (!fresh || !old) return;
      ["hero-bg", "hero-content"].forEach((cls) => {
        const a = old.querySelector("." + cls), b = fresh.querySelector("." + cls);
        if (a && b) a.replaceWith(b); else if (a) a.remove(); else if (b) old.prepend(b);
      });
      box.querySelectorAll(".hero-thumb").forEach((t, i) => { t.classList.toggle("on", i === cur); t.setAttribute("aria-selected", String(i === cur)); });
    };
    const restart = () => {
      clearInterval(heroTimer);
      heroTimer = setInterval(() => {
        if (!document.body.contains(box)) { clearInterval(heroTimer); return; }
        // Sahifa yashirin bo'lsa yoki banner ko'rinmay qolgan bo'lsa (pastga tushilgan) — almashtirmaymiz
        if (!document.hidden && box.getBoundingClientRect().bottom > 0) show(cur + 1);
      }, 8000);
    };
    box.addEventListener("click", (e) => {
      const b = e.target.closest("[data-hero]");
      if (!b) return;
      show(+b.dataset.hero);
      restart();
    });
    restart();
  }

  // Bosh sahifadagi katta anime kartochkasi (tavsifi bilan)
  function animeCard(m) {
    const pct = progressOf(m);
    const sub = I.subtitle(m);
    return `
      <a class="acard" href="${ruHref(m)}">
        <div class="acard-img">
          ${m.poster ? `<img src="${m.poster}" alt="" loading="lazy" onerror="retryImg(this)">` : ""}
          ${m.age ? `<span class="tag age">${esc(m.age)}</span>` : ""}
          ${ruLang(m) ? `<span class="tag">🔊 ${esc(I.w(ruLang(m)))}</span>` : ""}
          ${isFav(m.id) ? '<span class="tag fav">♥</span>' : ""}
          <div class="play-ico"><span><svg width="22" height="22" viewBox="0 0 24 24" fill="#fff"><path d="M8 5v14l11-7z"/></svg></span></div>
          ${pct > 0.01 && pct < 0.98 ? `<div class="progress-mini"><i style="width:${pct * 100}%"></i></div>` : ""}
        </div>
        <div class="acard-body">
          <b class="acard-title">${esc(titleOf(m))}</b>
          ${sub ? `<small class="acard-alt">${esc(sub)}</small>` : ""}
          <span class="acard-meta">${esc([m.year, m.genres.slice(0, 3).map(I.w).join(", ")].filter(Boolean).join(" · "))}</span>
          <p>${esc(I.desc(m))}</p>
        </div>
      </a>`;
  }

  // Bitta qism kartochkasi (bosh sahifadagi "Anime qismlari" qatori uchun)
  function epCard(m, i) {
    const e = (m.episodes && m.episodes[i]) || m;
    const id = ytId(e.youtube);
    const name = m.episodes ? I.ep(e.title || i + 1 + "-qism") : t("film");
    const p = store.get("animefan.pct." + (m.episodes ? epKey(m, i + 1) : m.id), 0);
    return `
      <a class="card" href="#/watch/${m.id}${m.episodes ? "/" + (i + 1) : ""}">
        <div class="poster">
          ${id ? `<img src="https://i.ytimg.com/vi/${id}/mqdefault.jpg" alt="" loading="lazy" onerror="retryImg(this)">` : ""}
          ${m.age ? `<span class="tag age">${esc(m.age)}</span>` : ""}
          <div class="play-ico"><span><svg width="22" height="22" viewBox="0 0 24 24" fill="#fff"><path d="M8 5v14l11-7z"/></svg></span></div>
        </div>
        ${p > 0.01 && p < 0.98 ? `<div class="progress-mini"><i style="width:${p * 100}%"></i></div>` : ""}
        <div class="card-body">
          <div class="card-title" title="${esc(titleOf(m))}">${esc(titleOf(m))}</div>
          <div class="card-sub">${esc(name)}</div>
        </div>
      </a>`;
  }

  function renderHome() {
    if (!M.length) {
      app.innerHTML = `
        <div class="hero hero-empty"><div class="hero-content">
          <img src="img/logo.svg" width="76" height="76" alt="" class="hero-logo">
          <h1>${t("home.welcome")}</h1><p>${t("home.welcome.text")}</p>
          ${donateOn ? `<button class="btn btn-primary" data-donate>❤ ${t("donate.btn")}</button>` : ""}
        </div></div>`;
      return;
    }
    // Bosh sahifaning asosiy qismini anime egallaydi: katta banner, anime kartochkalari, anime janrlari.
    // Ruscha subtitrli (yaponcha ovozli) anime bu yerga aralashmaydi — ular pastda alohida bo'limda
    const anime = M.filter((m) => m.type === "anime" && ruVoice(m));
    const subs = sortList(M.filter((m) => m.sub), "new");
    const heroList = anime.length ? anime : M.filter((m) => m.featured);
    const start = Math.floor(Math.random() * heroList.length);
    const cont = M.filter((m) => { const p = progressOf(m); return p > 0.01 && p < 0.98; });
    const animeGenres = uniq(anime.flatMap((m) => m.genres)).sort((a, b) => cmpText(I.w(a), I.w(b)));
    const isAnimeId = (id) => anime.some((m) => m.id === id);
    const animeArts = ARTS.filter((a) => isAnimeId(a.cover) || (a.blocks || []).some((b) => (b.movies || []).some(isAnimeId)));
    const animeEps = sortList(anime.slice(), "new").flatMap((m) => (m.episodes || [m]).map((e, i) => (m.sub && e.ruAudio === false ? "" : epCard(m, i))).filter(Boolean));
    // Multfilm va kinolar bosh sahifada faqat bitta qatorda; qolgani katalogda
    const others = sortList(M.filter((m) => m.type !== "anime"), "new").slice(0, 12);
    app.innerHTML =
      `<div id="heroBox">${hero(heroList[start] || M[0], heroList, start)}</div>` +
      appBanner() +
      (anime.length ? `
      <section class="section anime-zone">
        <div class="section-head"><h2>🎌 ${t("home.anime")} <small>${anime.length}</small></h2><a class="more" href="#/anime">${t("home.all")}</a></div>
        <p class="zone-sub">${t("home.anime.sub")}</p>
        <div class="anime-grid">${sortList(anime.slice(), "new").map(animeCard).join("")}</div>
        ${animeGenres.length ? `<div class="genre-cloud anime-genres">${animeGenres.map((g) => `<a href="#/anime?janr=${encodeURIComponent(g)}">${esc(I.w(g))}<small>${anime.filter((m) => m.genres.includes(g)).length}</small></a>`).join("")}</div>` : ""}
      </section>` : "") +
      (anime.length > 2 ? quizCta() : "") +
      (animeEps.length > 1 ? `
      <section class="section">
        <div class="section-head"><h2>📺 ${t("home.animeEps")} <small>${animeEps.length}</small></h2></div>
        <div class="row">${animeEps.join("")}</div>
      </section>` : "") +
      (subs.length ? `
      <section class="section sub-zone">
        <div class="section-head"><h2>💬 ${t("home.sub")} <small>${subs.length}</small></h2><a class="more" href="#/subtitr">${t("home.all")}</a></div>
        <p class="zone-sub">${t("home.sub.sub")}</p>
        <div class="row">${subs.slice(0, 24).map((m) => card(m)).join("")}</div>
      </section>` : "") +
      section(t("home.continue"), cont, "#/royxat/history") +
      `<div id="topViewed"></div>` +
      (animeArts.length ? `
      <section class="section">
        <div class="section-head"><h2>📰 ${t("home.animeArts")}</h2><a class="more" href="#/maqolalar">${t("home.all")}</a></div>
        <div class="art-grid">${animeArts.slice(0, 3).map(artCard).join("")}</div>
      </section>` : "") +
      tgCta() +
      adSlot("home") +
      (others.length ? `
      <section class="section others-zone">
        <div class="section-head"><h2>${t("home.others")}</h2></div>
        <div class="row">${others.map((m) => card(m)).join("")}</div>
      </section>` : "");

    mountHeroCarousel(heroList, start);

    // Eng ko'p ko'rilganlar (statistika ulangan bo'lsa)
    ST.topViews(16).then((top) => {
      const box = document.getElementById("topViewed");
      const items = top.map((x) => ({ m: M.find((m) => m.id === x.id), n: x.n })).filter((x) => x.m && x.m.type === "anime" && ruVoice(x.m)).slice(0, 12);
      if (!box || items.length < 3) return;
      box.outerHTML = `
        <section class="section">
          <div class="section-head"><h2>🔥 ${t("home.popularAnime")}</h2></div>
          <div class="row">${items.map(({ m, n }) => card(m, "👁 " + t("st.views", { n: fmtNum(n) }), true)).join("")}</div>
        </section>`;
    }, () => {});
  }

  /* ---------- Maqolalar ---------- */
  const ARTS = (window.ARTICLES || []).slice().sort((a, b) => String(b.date).localeCompare(String(a.date)));
  const tr = (pair) => (Array.isArray(pair) ? (I.lang === "ru" && pair[1]) || pair[0] : pair || "");
  const UZ_MONTHS = ["yanvar", "fevral", "mart", "aprel", "may", "iyun", "iyul", "avgust", "sentyabr", "oktyabr", "noyabr", "dekabr"];
  const fmtDate = (d) => {
    const x = new Date(d + "T12:00:00");
    if (isNaN(x)) return d;
    return I.lang === "ru" ? x.toLocaleDateString("ru-RU", { day: "numeric", month: "long", year: "numeric" }) : x.getDate() + "-" + UZ_MONTHS[x.getMonth()] + ", " + x.getFullYear();
  };
  const byId = (id) => ALL.find((m) => m.id === id);
  function artCover(a) { const m = byId(a.cover); return m ? m.banner || m.poster : ""; }
  function artCard(a) {
    const m = byId(a.cover);
    return `
      <a class="art-card" href="#/maqola/${esc(a.id)}">
        <div class="art-img">${m ? `<img src="${m.poster}" alt="" loading="lazy" onerror="retryImg(this)">` : ""}<span class="art-type ${a.type === "news" ? "news" : ""}">${t(a.type === "news" ? "art.news" : "art.review")}</span></div>
        <div class="art-body">
          <small>${fmtDate(a.date)}</small>
          <b>${esc(tr(a.title))}</b>
          <p>${esc(tr(a.intro))}</p>
          <span class="art-more">${t("art.read")}</span>
        </div>
      </a>`;
  }
  function renderArticles() {
    document.title = t("art.title") + " — AnimeFan";
    app.innerHTML = `
      <section class="section">
        <div class="section-head"><h2>${t("art.title")} <small>${ARTS.length}</small></h2></div>
        <div class="art-grid">${ARTS.map(artCard).join("")}</div>
      </section>`;
  }
  function renderArticle(id) {
    const a = ARTS.find((x) => x.id === id);
    if (!a) { app.innerHTML = `<section class="section"><p class="empty">${t("art.notfound")} <a href="#/maqolalar">${t("art.back")}</a></p></section>`; return; }
    document.title = tr(a.title) + " — AnimeFan";
    const cover = artCover(a);
    const movieRow = (m) => `
      <div class="art-movie">
        <a class="thumb" href="#/watch/${m.id}">${m.poster ? `<img src="${m.poster}" alt="" loading="lazy" onerror="retryImg(this)">` : ""}</a>
        <div>
          <a class="art-movie-title" href="#/watch/${m.id}">${esc(titleOf(m))}</a>
          <small>${[typeOne(m.type), m.year, m.age, m.lang ? I.w(m.lang) : ""].filter(Boolean).map(esc).join(" · ")}</small>
          <p>${esc(I.desc(m))}</p>
          <a class="btn btn-primary" href="#/watch/${m.id}"><svg width="16" height="16" viewBox="0 0 24 24" fill="#fff"><path d="M8 5v14l11-7z"/></svg> ${t("art.watch")}</a>
        </div>
      </div>`;
    app.innerHTML = `
      <article class="article">
        <a class="art-back" href="#/maqolalar">${t("art.back")}</a>
        ${cover ? `<div class="art-cover"><img src="${cover}" data-fb="${(byId(a.cover) || {}).poster || ""}" alt="" onerror="retryImg(this)"></div>` : ""}
        <div class="art-meta"><span class="art-type ${a.type === "news" ? "news" : ""}">${t(a.type === "news" ? "art.news" : "art.review")}</span> ${fmtDate(a.date)}</div>
        <h1>${esc(tr(a.title))}</h1>
        <p class="art-intro">${esc(tr(a.intro))}</p>
        ${(a.blocks || []).map((b) => {
          const ms = (b.movies || []).map((mid) => M.find((m) => m.id === mid)).filter(Boolean);
          return `
            <section class="art-block">
              ${b.h ? `<h2>${esc(tr(b.h))}</h2>` : ""}
              ${b.text ? `<p>${esc(tr(b.text))}</p>` : ""}
              ${ms.map(movieRow).join("")}
            </section>`;
        }).join("")}
        <a class="art-back" href="#/maqolalar">${t("art.back")}</a>
      </article>`;
  }

  /* ---------- Statistika sahifasi ---------- */
  function renderStats() {
    document.title = t("st.title") + " — AnimeFan";
    if (!ST.enabled) {
      app.innerHTML = `<section class="section"><div class="section-head"><h2>${t("st.title")}</h2></div><p class="empty">${t("st.off")}${isLocal ? "<br>" + t("st.setup") : ""}</p></section>`;
      return;
    }
    app.innerHTML = `<section class="section"><div class="section-head"><h2>${t("st.title")}</h2></div><p class="empty">${t("c.loading")}</p></section>`;
    Promise.all([ST.lastDays(30), ST.topViews(20)]).then(([days, top]) => {
      if (!location.hash.startsWith("#/statistika")) return;
      const today = days[days.length - 1] || { views: 0, visitors: 0 };
      // Shkala tepasi juft son bo'lsin — o'rtadagi chiziq butun songa to'g'ri keladi
      const max = Math.max(2, Math.ceil(Math.max(...days.map((d) => d.visitors)) / 2) * 2);
      const short = (d) => d.slice(8, 10) + "." + d.slice(5, 7);
      const topItems = top.map((x) => ({ m: ALL.find((m) => m.id === x.id), n: x.n })).filter((x) => x.m);
      const topMax = Math.max(1, ...topItems.map((x) => x.n));
      app.innerHTML = `
        <section class="section stats-page">
          <div class="section-head"><h2>${t("st.title")}</h2></div>
          <div class="st-tiles">
            ${tile(fmtNum(today.visitors), t("st.today"))}
            ${tile(fmtNum(today.views), t("st.todayViews"))}
            ${tile(fmtNum(sumOf(days, "visitors", 7)), t("st.week"))}
            ${tile(fmtNum(sumOf(days, "visitors", 30)), t("st.month"))}
            ${tile(fmtNum(sumOf(days, "views", 30)), t("st.monthViews"))}
          </div>
          <div class="st-card">
            <h3>${t("st.chart")}</h3>
            <div class="st-chart" role="img" aria-label="${t("st.chart")}">
              <div class="st-axis"><span>${fmtNum(max)}</span><span>${fmtNum(max / 2)}</span><span>0</span></div>
              <div class="st-bars">
                ${days.map((d) => `<div class="st-col" tabindex="0" data-tip="${esc(t("st.tip", { d: short(d.day), v: fmtNum(d.visitors), p: fmtNum(d.views) }))}"><i style="height:${(d.visitors / max) * 100}%"></i></div>`).join("")}
              </div>
            </div>
            <div class="st-xlabels"><span>${short(days[0].day)}</span><span>${short(days[14].day)}</span><span>${short(days[29].day)}</span></div>
            <details class="st-table">
              <summary>${t("st.table")}</summary>
              <table><thead><tr><th>${t("st.date")}</th><th>${t("st.visitors")}</th><th>${t("st.pages")}</th></tr></thead>
              <tbody>${days.slice().reverse().map((d) => `<tr><td>${d.day}</td><td>${fmtNum(d.visitors)}</td><td>${fmtNum(d.views)}</td></tr>`).join("")}</tbody></table>
            </details>
            <small class="st-note">${t("st.note")}</small>
          </div>
          <div class="st-card">
            <h3>${t("st.top")}</h3>
            ${topItems.length ? `<ol class="st-top">${topItems.map(({ m, n }) => `
              <li><a href="#/watch/${m.id}"><span class="st-name">${esc(titleOf(m))}</span><span class="st-meter"><i style="width:${(n / topMax) * 100}%"></i></span><b>${fmtNum(n)}</b></a></li>`).join("")}</ol>`
              : `<p class="empty">${t("st.empty")}</p>`}
          </div>
        </section>`;
    }, () => {
      if (location.hash.startsWith("#/statistika")) app.innerHTML = `<section class="section"><p class="empty">${t("st.error")}</p></section>`;
    });
  }

  /* ---------- Reklama sahifasi ---------- */
  function renderAdsPage() {
    document.title = t("ad.page.title") + " — AnimeFan";
    const place = (title, text, icon) => `<div class="adp-place"><div class="adp-ico">${icon}</div><b>${title}</b><p>${text}</p><small>${t("ad.size")}</small></div>`;
    app.innerHTML = `
      <section class="section adp">
        <div class="adp-hero">
          <span class="ad-badge-inline">📢 ${t("ad.label")}</span>
          <h1>${t("ad.page.title")}</h1>
          <p>${t("ad.page.lead")}</p>
          ${phoneLink("adp-phone")}
        </div>
        <div class="st-card">
          <h3>${t("ad.page.stats")}</h3>
          <div class="st-tiles" id="adStats">
            ${tile(fmtNum(ALL.length), t("ad.page.videos"))}
          </div>
          ${ST.enabled ? `<a class="adp-link" href="#/statistika">${t("ad.statsLink")}</a>` : ""}
        </div>
        <div class="st-card">
          <h3>${t("ad.page.who")}</h3>
          <p class="adp-text">${t("ad.page.whoText")}</p>
        </div>
        <h3 class="adp-h">${t("ad.page.places")}</h3>
        <div class="adp-places">
          ${place(t("ad.place.home"), t("ad.place.homeText"), "🏠")}
          ${place(t("ad.place.catalog"), t("ad.place.catalogText"), "🔎")}
        </div>
        <div class="st-card">
          <h3>${t("ad.page.how")}</h3>
          <ol class="adp-steps"><li>${t("ad.step1")}</li><li>${t("ad.step2")}</li><li>${t("ad.step3")}</li></ol>
          <p class="adp-text">${t("ad.price")}</p>
          ${phoneLink("adp-phone")}
        </div>
      </section>`;
    if (ST.enabled) {
      ST.lastDays(30).then((days) => {
        const box = document.getElementById("adStats");
        if (!box || !days.length) return;
        box.insertAdjacentHTML("afterbegin", tile(fmtNum(sumOf(days, "visitors", 30)), t("st.month")) + tile(fmtNum(sumOf(days, "views", 30)), t("st.monthViews")));
      }, () => {});
    }
  }

  /* ---------- Katalog ---------- */
  function sortList(list, sort) {
    const cmp = {
      new: (a, b) => String(b.added || "").localeCompare(String(a.added || "")) || (b.year || 0) - (a.year || 0),
      year: (a, b) => (b.year || 0) - (a.year || 0) || cmpText(titleOf(a), titleOf(b)),
      old: (a, b) => (a.year || 9999) - (b.year || 9999) || cmpText(titleOf(a), titleOf(b)),
      az: (a, b) => cmpText(titleOf(a), titleOf(b))
    }[sort] || (() => 0);
    return list.sort(cmp);
  }
  const matches = (m, q) => [m.title, m.alt, m.orig, m.studio, m.desc, I.desc(m), ...m.genres, ...m.genres.map(I.w)].join(" ").toLowerCase().includes(q);

  function applyFilters(p) {
    const genres = p.janr ? p.janr.split(",").filter(Boolean) : [];
    const q = (p.q || "").toLowerCase().trim();
    const maxAge = AGES.indexOf(p.yosh);
    return sortList(M.filter((m) =>
      (!p.tur || m.type === p.tur) &&
      genres.every((g) => m.genres.includes(g)) &&
      (!p.yildan || (m.year || 0) >= +p.yildan) &&
      (!p.yilgacha || (m.year || 0) <= +p.yilgacha) &&
      (!p.fasl || m.season === p.fasl) &&
      (!p.holat || m.status === p.holat) &&
      (!p.format || m.format === p.format) &&
      (!p.til || m.lang === p.til) &&
      (maxAge < 0 || AGES.indexOf(m.age) <= maxAge) &&
      (!q || matches(m, q))
    ), p.sort || "new");
  }
  const buildHash = (base, p) => {
    const qs = Object.entries(p).filter(([, v]) => v).map(([k, v]) => k + "=" + encodeURIComponent(v)).join("&");
    return "#/" + base + (qs ? "?" + qs : "");
  };
  function chips(name, options, current) {
    return `<div class="chips">
      <button type="button" class="chip${!current ? " on" : ""}" data-f="${name}" data-v="">${t("cat.all")}</button>
      ${options.map(([v, label]) => `<button type="button" class="chip${current === v ? " on" : ""}" data-f="${name}" data-v="${esc(v)}">${esc(label)}</button>`).join("")}
    </div>`;
  }

  function renderCatalog(base, p) {
    // #/subtitr — faqat ruscha subtitrli anime; #/anime — faqat ovozli anime (subtitrlilar alohida)
    const subMode = base === "subtitr" ? "only" : base === "anime" ? "hide" : "";
    const fixedType = TYPE_KEYS.includes(base) ? base : subMode === "only" ? "anime" : "";
    if (fixedType) p.tur = fixedType;
    let list = applyFilters(p);
    if (subMode === "only") list = list.filter((m) => m.sub);
    else if (subMode === "hide") list = list.filter(ruVoice);
    const subCount = M.filter((m) => m.sub).length;
    const genres = p.janr ? p.janr.split(",").filter(Boolean) : [];
    const activeCount = ["janr", "yildan", "yilgacha", "fasl", "holat", "format", "yosh", "til", "q"].filter((k) => p[k]).length + (!fixedType && p.tur ? 1 : 0);
    const title = p.q ? t("cat.search", { q: esc(p.q) }) : subMode === "only" ? "💬 " + t("sub.title") : fixedType ? typeMany(fixedType) : t("cat.title");
    const yearOpts = (sel) => `<option value="">—</option>` + ALL_YEARS.map((y) => `<option value="${y}"${+sel === y ? " selected" : ""}>${y}</option>`).join("");
    const open = store.get("animefan.filtersOpen", false);

    app.innerHTML = `
      <div class="catalog">
        <aside class="filters${open ? " open" : ""}" id="filters">
          <div class="filters-head"><h3>${t("cat.filters")}</h3>${activeCount ? `<a class="clear" href="${buildHash(base, {})}">${t("cat.clear")}</a>` : ""}</div>
          ${p.q ? `<div class="f-group"><label>${t("cat.query")}</label><div class="chips"><button type="button" class="chip on" data-f="q" data-v="">${esc(p.q)} ✕</button></div></div>` : ""}
          ${fixedType ? "" : `<div class="f-group"><label>${t("cat.type")}</label>${chips("tur", TYPE_KEYS.map((k) => [k, typeOne(k)]), p.tur)}</div>`}
          <div class="f-group"><label>${t("cat.genres")} <small>${t("cat.genres.hint")}</small></label>
            <div class="chips">${ALL_GENRES.map((g) => `<button type="button" class="chip${genres.includes(g) ? " on" : ""}" data-g="${esc(g)}">${esc(I.w(g))}</button>`).join("")}</div>
          </div>
          <div class="f-group"><label>${t("cat.year")}</label>
            <div class="f-row"><select data-sel="yildan">${yearOpts(p.yildan)}</select><span>—</span><select data-sel="yilgacha">${yearOpts(p.yilgacha)}</select></div>
          </div>
          <div class="f-group"><label>${t("cat.lang")}</label>${chips("til", ALL_LANGS.map((l) => [l, I.w(l)]), p.til)}</div>
          <div class="f-group"><label>${t("cat.season")}</label>${chips("fasl", SEASON_KEYS.map((k) => [k, seasonName(k)]), p.fasl)}</div>
          <div class="f-group"><label>${t("cat.status")}</label>${chips("holat", STATUS_KEYS.map((k) => [k, t("status." + k)]), p.holat)}</div>
          <div class="f-group"><label>${t("cat.format")}</label>${chips("format", [["Serial", t("format.Serial")], ["Film", t("format.Film")]], p.format)}</div>
          <div class="f-group"><label>${t("cat.age")} <small>${t("cat.age.hint")}</small></label>${chips("yosh", AGES.slice(0, S.kids ? 3 : 5).map((a) => [a, a]), p.yosh)}</div>
        </aside>
        <section class="results">
          <div class="results-head">
            <h2>${title} <small>${t("cat.count", { n: list.length })}</small></h2>
            <div class="results-tools">
              <button type="button" class="btn btn-ghost f-toggle" data-ftoggle>${t("cat.filters")}${activeCount ? ` (${activeCount})` : ""}</button>
              <select data-sel="sort">${SORT_KEYS.map((k) => `<option value="${k}"${(p.sort || "new") === k ? " selected" : ""}>${t("sort." + k)}</option>`).join("")}</select>
            </div>
          </div>
          ${subMode === "only" ? `<p class="zone-sub">${t("home.sub.sub")}</p>` : ""}
          ${subMode === "hide" && subCount ? `<a class="sub-link" href="#/subtitr">💬 ${t("sub.link")} <b>${subCount}</b> →</a>` : ""}
          ${adSlot("catalog")}
          ${list.length ? `<div class="grid">${list.map((m) => card(m, "", subMode === "hide")).join("")}</div>` : `<p class="empty">${t("cat.empty")} <a href="${buildHash(base, {})}">${t("cat.reset")}</a></p>`}
        </section>
      </div>`;

    const go = (patch) => { const next = Object.assign({}, p, patch); if (fixedType) delete next.tur; location.hash = buildHash(base, next); };
    app.querySelector(".catalog").addEventListener("click", (e) => {
      const c = e.target.closest("[data-f]");
      if (c) { go({ [c.dataset.f]: c.dataset.v }); return; }
      const g = e.target.closest("[data-g]");
      if (g) { const s = new Set(genres); s.has(g.dataset.g) ? s.delete(g.dataset.g) : s.add(g.dataset.g); go({ janr: [...s].join(",") }); return; }
      if (e.target.closest("[data-ftoggle]")) { const f = document.getElementById("filters"); f.classList.toggle("open"); store.set("animefan.filtersOpen", f.classList.contains("open")); }
    });
    app.querySelectorAll("[data-sel]").forEach((s) => s.addEventListener("change", () => go({ [s.dataset.sel]: s.value })));
  }

  /* ---------- Mening ro'yxatim ---------- */
  function renderMyList(tab) {
    const l = lists(), f = favs(), h = history();
    const tabs = [["history", t("list.history")], ["fav", t("list.fav")], ...LIST_KEYS.map((k) => [k, t("list." + k)])];
    tab = tabs.some(([k]) => k === tab) ? tab : "history";
    const count = (k) => k === "history" ? h.filter((x) => M.some((m) => m.id === x.id)).length : k === "fav" ? M.filter((m) => f[m.id]).length : M.filter((m) => l[m.id] === k).length;
    let body;
    if (tab === "history") {
      const items = h.map((x) => ({ x, m: M.find((m) => m.id === x.id) })).filter((o) => o.m);
      body = items.length
        ? `<div class="list-tools"><button class="btn btn-ghost" data-clear-history>${t("list.history.clear")}</button></div>
           <div class="grid">${items.map(({ x, m }) => card(m, ago(x.at) + (m.episodes && m.episodes.length > 1 ? " · " + I.ep(m.episodes[(x.ep || 1) - 1]?.title || "") : ""))).join("")}</div>`
        : `<p class="empty">${t("list.history.empty")}</p>`;
    } else {
      const items = M.filter((m) => (tab === "fav" ? f[m.id] : l[m.id] === tab));
      body = items.length ? `<div class="grid">${items.map((m) => card(m)).join("")}</div>` : `<p class="empty">${t("list.empty")}</p>`;
    }
    app.innerHTML = `
      <section class="section">
        <div class="section-head"><h2>${t("list.title")}</h2></div>
        <div class="tabs">${tabs.map(([k, v]) => `<a class="tab${k === tab ? " on" : ""}" href="#/royxat/${k}">${v} <small>${count(k)}</small></a>`).join("")}</div>
        ${body}
      </section>`;
    app.querySelector("[data-clear-history]")?.addEventListener("click", () => { store.set("animefan.history", []); toast(t("set.cleared")); renderMyList("history"); });
  }

  /* ---------- Video sahifasi ---------- */
  const infoRow = (label, value) => (value ? `<dt>${label}</dt><dd>${value}</dd>` : "");
  const TG_ICON = '<svg viewBox="0 0 24 24" width="18" height="18"><path fill="currentColor" d="M9.04 15.33 8.87 19c.4 0 .58-.17.79-.38l1.9-1.82 3.94 2.88c.72.4 1.24.19 1.43-.67l2.6-12.18c.24-1.06-.4-1.48-1.1-1.22L3.15 10.2c-1.02.4-1.01.97-.18 1.23l3.92 1.22 9.1-5.74c.43-.28.82-.12.5.16z"/></svg>';
  const SHARE_ICON = '<svg viewBox="0 0 24 24" width="18" height="18"><path fill="currentColor" d="M18 16.08c-.76 0-1.44.3-1.96.77L8.91 12.7c.05-.23.09-.46.09-.7s-.04-.47-.09-.7l7.05-4.11A2.99 2.99 0 1 0 15 5c0 .24.04.47.09.7L8.04 9.81a3 3 0 1 0 0 4.38l7.12 4.16c-.05.21-.08.43-.08.65A2.92 2.92 0 1 0 18 16.08z"/></svg>';

  function renderWatch(id, epArg) {
    const m = M.find((x) => x.id === id);
    if (!m) { app.innerHTML = `<section class="section"><p class="empty">${t("w.notfound")}</p></section>`; return; }

    let ep = null, n = 0;
    const many = m.episodes && m.episodes.length > 1;
    if (m.episodes && m.episodes.length) {
      n = Math.min(m.episodes.length, Math.max(1, parseInt(epArg, 10) || lastEp(m)));
      ep = m.episodes[n - 1];
      store.set("animefan.lastep." + m.id, n);
    }
    addHistory(m.id, n || 1);
    const epTitle = ep ? I.ep(ep.title || n + "-qism") : "";
    document.title = titleOf(m) + (many ? " — " + epTitle : "") + " — AnimeFan";

    const score = (x) => x.genres.filter((g) => m.genres.includes(g)).length * 2 + (x.type === m.type ? 3 : 0) + (x.lang === m.lang ? 1 : 0);
    const similar = M.filter((x) => x.id !== m.id).sort((a, b) => score(b) - score(a)).slice(0, 8);
    const cur = listOf(m.id);
    const yearHtml = m.year ? `<a href="#/katalog?yildan=${m.year}&yilgacha=${m.year}">${m.year}</a>` + (m.season ? `, <a href="#/katalog?fasl=${m.season}">${seasonName(m.season).toLowerCase()}</a>` : "") : "";
    const epsHtml = m.format === "Film"
      ? (epCount(m) > 1 && !m.versions ? t("w.eps.film", { n: epCount(m) }) : "")
      : [m.total ? t("w.eps.total", { n: m.total }) : "", m.episodes ? t("w.eps.site", { n: epCount(m) }) : ""].filter(Boolean).join(", ");
    const prevHref = many && n > 1 ? `#/watch/${m.id}/${n - 1}` : "";
    const nextHref = many && n < m.episodes.length ? `#/watch/${m.id}/${n + 1}` : "";
    // Har bir animening o'z sahifasi bor (anime/<id>/) — Telegram'da rasmi va nomi bilan chiqadi
    const shareUrl = location.origin + "/" + m.type + "/" + m.id + "/" + (many && n > 1 ? "#/watch/" + m.id + "/" + n : "");

    app.innerHTML = `
      <div class="watch">
        <div class="watch-main">
          <div id="playerBox"></div>
          ${many ? `
            <div class="ep-nav">
              ${prevHref ? `<a class="btn btn-ghost" href="${prevHref}">${t("w.prev")}</a>` : "<span></span>"}
              <span class="ep-now">${esc(epTitle)} <small>${n} / ${m.episodes.length}</small></span>
              ${nextHref ? `<a class="btn btn-primary" href="${nextHref}">${t("w.next")}</a>` : "<span></span>"}
            </div>
            <div class="episodes">
              <h3>${t("w.episodes")} <small>${m.episodes.length}</small></h3>
              <div class="ep-list">
                ${m.episodes.map((e, i) => {
                  const p = store.get("animefan.pct." + epKey(m, i + 1), 0);
                  const name = I.ep(e.title || i + 1 + "-qism");
                  // Nomi "6-qism. ..." bo'lsa — belgida haqiqiy qism raqami (6), nomda esa faqat sarlavha
                  const real = String(e.title || "").match(/^(\d+)-qism\.\s*(.+)$/);
                  return `<a href="#/watch/${m.id}/${i + 1}" class="ep${i + 1 === n ? " on" : ""}${p >= 0.98 ? " seen" : ""}" title="${esc(name)}"><b>${real ? real[1] : i + 1}</b><span>${esc(real ? I.ep(real[2]) : name)}</span></a>`;
                }).join("")}
              </div>
            </div>` : ""}
          <div class="watch-info">
            <div class="title-row">
              <div>
                <h1>${esc(titleOf(m))}</h1>
                ${I.subtitle(m) ? `<div class="alt">${esc(I.subtitle(m))}</div>` : ""}
              </div>
              <div class="actions">
                <select class="list-select${cur ? " on" : ""}" data-list aria-label="${t("list.add")}">
                  <option value="">${cur ? t("list.remove") : t("list.add")}</option>
                  ${LIST_KEYS.map((k) => `<option value="${k}"${cur === k ? " selected" : ""}>${t("list." + k)}</option>`).join("")}
                </select>
                <button class="icon-act fav-btn${isFav(m.id) ? " on" : ""}" data-fav title="${t("fav.add")}" aria-pressed="${isFav(m.id)}">♥</button>
                <button class="icon-act" data-share title="${t("w.share")}" aria-label="${t("w.share")}">${SHARE_ICON}</button>
                <a class="icon-act tg" href="https://t.me/share/url?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(titleOf(m) + " — AnimeFan")}" target="_blank" rel="noopener" title="Telegram" aria-label="Telegram">${TG_ICON}</a>
              </div>
            </div>
            ${m.note ? `<div class="note">ℹ ${esc(I.w(m.note))}</div>` : ""}
            ${m.format !== "Film" && m.total && m.total > epCount(m) ? `<button type="button" class="faq-hint" data-faq-go="eps">❓ ${t("faq.why", { n: epCount(m), total: m.total })}</button>` : ""}
            <div class="rate" id="rateBox"></div>
            <dl class="info">
              ${infoRow(t("w.type"), typeOne(m.type) + (m.format ? " · " + t("format." + m.format) : ""))}
              ${infoRow(t("w.year"), yearHtml)}
              ${infoRow(t("w.status"), m.status ? t("status." + m.status) : "")}
              ${infoRow(t("w.eps"), epsHtml)}
              ${infoRow(t("w.genres"), m.genres.map(genreLink).join(", "))}
              ${infoRow(t("w.age"), m.age ? `<span class="age-pill">${esc(m.age)}</span>` : "")}
              ${infoRow(t("w.lang"), m.lang ? `<a href="#/katalog?til=${encodeURIComponent(m.lang)}">${esc(I.w(m.lang))}</a>` : "")}
              ${infoRow(t("w.studio"), esc(I.w(m.studio || "")))}
              ${ST.enabled ? infoRow(t("w.views"), '<span id="viewsCount">…</span>') : ""}
            </dl>
            <p class="desc">${esc(I.desc(m))}</p>
            ${donateOn ? `
              <div class="donate-box">
                <div><b>${t("donate.box.title")}</b><span>${t("donate.box.text")}</span></div>
                <button class="btn btn-primary" data-donate>❤ ${t("donate.btn")}</button>
              </div>` : ""}
            ${faqBlock(m)}
            <section class="comments" id="comments"></section>
          </div>
        </div>
        <aside class="side">
          <h3>${t("w.similar")}</h3>
          ${similar.map((s) => `
            <a class="side-item" href="#/watch/${s.id}">
              <div class="thumb">${s.poster ? `<img src="${s.poster}" alt="" loading="lazy" onerror="retryImg(this)">` : ""}</div>
              <div><b>${esc(titleOf(s))}</b><small>${typeOne(s.type)}${s.year ? " · " + s.year : ""}${s.age ? " · " + esc(s.age) : ""}</small></div>
            </a>`).join("")}
        </aside>
      </div>`;

    const sel = app.querySelector("[data-list]");
    sel.addEventListener("change", () => {
      setList(m.id, sel.value);
      sel.classList.toggle("on", !!sel.value);
      sel.options[0].textContent = sel.value ? t("list.remove") : t("list.add");
      toast(sel.value ? t("list.added", { l: t("list." + sel.value) }) : t("list.removed"));
    });
    app.querySelector("[data-fav]").addEventListener("click", (e) => {
      const on = toggleFav(m.id);
      e.currentTarget.classList.toggle("on", on);
      e.currentTarget.setAttribute("aria-pressed", on);
      toast(on ? t("fav.added") : t("fav.removed"));
    });
    // "Nega qolgan qismlar yo'q?" — pastdagi savollar blokiga tushib, javobni ochadi
    app.querySelector("[data-faq-go]")?.addEventListener("click", (e) => {
      const d = app.querySelector(`.faq-item[data-faq="${e.currentTarget.dataset.faqGo}"]`);
      if (!d) return;
      d.open = true;
      d.scrollIntoView({ behavior: "smooth", block: "center" });
      d.classList.add("flash"); setTimeout(() => d.classList.remove("flash"), 1600);
    });
    app.querySelector("[data-share]").addEventListener("click", () => {
      if (navigator.share) navigator.share({ title: titleOf(m) + " — AnimeFan", url: shareUrl }).catch(() => {});
      else if (navigator.clipboard) navigator.clipboard.writeText(shareUrl).then(() => toast(t("w.copyLink")), () => {});
    });

    const social = window.AnimeFanSocial;
    if (social) {
      social.mountRating(document.getElementById("rateBox"), m.id, { toast });
      social.mountComments(document.getElementById("comments"), m.id, { toast, ep: many && m.format === "Serial" ? n : 0 });
    }
    if (ST.enabled) {
      // route() oxirida ko'rish sanaladi, keyin o'qiymiz
      setTimeout(() => ST.movieViews(m.id).then((v) => {
        const el = document.getElementById("viewsCount");
        if (el) el.textContent = v == null ? "—" : "👁 " + fmtNum(v);
      }, () => {}), 0);
    }

    const source = ep ? Object.assign({ poster: m.poster, cc: m.cc, ruAudio: m.ruAudio }, ep, { id: epKey(m, n) }) : m;
    // Oldingi qism tugab, avtomatik shu qismga o'tilgan bo'lsa — muqovasiz darhol boshlanadi
    const autoNow = window.__afAutoNext === m.id;
    window.__afAutoNext = null;
    player = window.AnimeFanPlayer.create(document.getElementById("playerBox"), source, {
      title: titleOf(m) + (many ? " — " + epTitle : ""),
      autoplay: autoNow,
      onEnded: () => {
        if (!nextHref || !S.autonext) return;
        toast(t("w.nextSoon"));
        setTimeout(() => { if (location.hash.includes("/watch/" + m.id)) { window.__afAutoNext = m.id; location.hash = nextHref; } }, 1800);
      }
    });
    window.scrollTo(0, 0);
  }

  /* ---------- Qidiruv tavsiyalari ---------- */
  let sugTimer;
  function renderSuggest() {
    const q = search.value.trim().toLowerCase();
    if (q.length < 2) { suggest.hidden = true; return; }
    const found = sortList(M.filter((m) => matches(m, q)), "az");
    suggest.innerHTML = found.length
      ? found.slice(0, 6).map((m) => `
          <a class="sug" href="#/watch/${m.id}">
            <span class="sug-thumb">${m.poster ? `<img src="${m.poster}" alt="">` : ""}</span>
            <span><b>${esc(titleOf(m))}</b><small>${typeOne(m.type)}${m.year ? " · " + m.year : ""}${m.lang ? " · " + esc(I.w(m.lang)) : ""}</small></span>
          </a>`).join("") + `<a class="sug-all" href="${buildHash("katalog", { q: search.value.trim() })}">${t("search.all")} (${found.length}) →</a>`
      : `<div class="sug-none">${t("search.none")}</div>`;
    suggest.hidden = false;
  }
  search.addEventListener("input", () => { clearTimeout(sugTimer); sugTimer = setTimeout(renderSuggest, 150); });
  search.addEventListener("focus", renderSuggest);
  search.addEventListener("keydown", (e) => {
    if (e.key === "Enter") { const q = search.value.trim(); if (q) { location.hash = buildHash("katalog", { q }); suggest.hidden = true; search.blur(); } }
    if (e.key === "Escape") { suggest.hidden = true; search.blur(); }
  });

  /* ---------- Umumiy bosishlar ---------- */
  document.addEventListener("click", (e) => {
    if (e.target.closest("[data-donate]")) { e.preventDefault(); openDonate(); return; }
    if (e.target.closest("[data-settings]")) { openSettings(); return; }
    if (e.target.closest("[data-account]")) { openAccount(); return; }
    if (e.target.closest("[data-install]")) { installApp(); return; }
    const hideApp = e.target.closest("[data-app-hide]");
    if (hideApp) { store.set("animefan.appbanner.hide", true); hideApp.closest(".app-banner-wrap")?.remove(); return; }
    if (e.target.closest("[data-lang-toggle]")) { I.setLang(I.lang === "uz" ? "ru" : "uz"); return; }
    const dd = e.target.closest("[data-dd]");
    if (dd) { ddPanel.hidden = !ddPanel.hidden; dd.setAttribute("aria-expanded", String(!ddPanel.hidden)); return; }
    if (!e.target.closest("#ddPanel") || e.target.closest("a")) closeDD();
    if (!e.target.closest(".search")) suggest.hidden = true;
    if (e.target.closest(".sug, .sug-all")) { suggest.hidden = true; search.blur(); }
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeDD();
    if (e.key === "/" && !/input|textarea|select/i.test(document.activeElement.tagName)) { e.preventDefault(); search.focus(); }
  });

  // Tepaga qaytish tugmasi
  const topBtn = document.createElement("button");
  topBtn.className = "to-top";
  topBtn.innerHTML = "↑";
  topBtn.hidden = true;
  topBtn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
  document.body.appendChild(topBtn);
  window.addEventListener("scroll", () => { topBtn.hidden = window.scrollY < 600; topBtn.title = t("top"); }, { passive: true });

  /* ---------- Yo'naltirish ---------- */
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
    suggest.hidden = true;
    document.title = "AnimeFan — " + (I.lang === "ru" ? "аниме с русской озвучкой" : "rus tilida anime");
    const { page, parts, params } = parseHash();
    const path = parts.join("/");
    const samePage = path === lastPath;
    lastPath = path;
    document.querySelectorAll("[data-nav]").forEach((a) => a.classList.toggle("active", a.dataset.nav === (page === "maqola" ? "maqolalar" : page)));
    if (page === "katalog" && params.q) search.value = params.q; else if (page !== "katalog") search.value = "";

    if (page === "watch") renderWatch(parts[1] || "", parts[2]);
    else if (page === "katalog" || page === "subtitr" || TYPE_KEYS.includes(page)) renderCatalog(page, params);
    else if (page === "search") location.replace(buildHash("katalog", { q: parts[1] || "" }));
    else if (page === "royxat") renderMyList(parts[1]);
    else if (page === "maqolalar") renderArticles();
    else if (page === "maqola") renderArticle(parts[1] || "");
    else if (page === "statistika") renderStats();
    else if (page === "reklama") renderAdsPage();
    else if (page === "ilova") renderAppPage();
    else if (page === "test") renderQuiz();
    else if (page === "savollar") renderFaqPage();
    else if (page === "tasodifiy" && M.length) { location.replace("#/watch/" + M[Math.floor(Math.random() * M.length)].id); return; }
    else renderHome();
    if (page !== "watch" && !samePage) window.scrollTo(0, 0);
    ST.pageview(page === "watch" && M.some((m) => m.id === parts[1]) ? parts[1] : null);
  }
  function rerender() { lastPath = null; const y = window.scrollY; route(); window.scrollTo(0, y); }

  document.addEventListener("langchange", () => { applyLook(); rebuild(); renderMegaMenu(); drawAccountBtn(); rerender(); });

  // Ilova (PWA) uchun service worker — internet uzilganda ham ochilishi uchun
  if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost")) {
    window.addEventListener("load", () => navigator.serviceWorker.register("sw.js").catch(() => {}));
  }

  I.applyStatic();
  applyLook();
  drawAccountBtn();
  rebuild();
  renderMegaMenu();
  window.addEventListener("hashchange", route);
  route();
})();
