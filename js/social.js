/*
  IZOHLAR VA REYTING
  ------------------
  Hamma tomoshabinlar bir-birining izoh va baholarini ko'rishi uchun
  js/config.js dagi "firebase" sozlamasini to'ldiring (README.md → "Izohlar va reyting").
  Sozlama bo'sh bo'lsa — izoh va baholar faqat shu brauzerda saqlanadi.
*/
(function () {
  const I = window.AF_I18N;
  const t = I.t;
  const { store } = window.AnimeFanPlayer;
  const FB = (window.SITE_CONFIG && window.SITE_CONFIG.firebase) || {};
  const shared = !!(FB.apiKey && FB.projectId && FB.appId);
  const SDK = "https://www.gstatic.com/firebasejs/10.12.2/";
  const NAME_MAX = 40, TEXT_MAX = 1000, PAUSE_SEC = 30;
  const LINK_RE = /(https?:\/\/|www\.)/i;

  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const newId = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 8);

  /* ---------- Firebase ulanishi ---------- */
  let conn = null;
  function connect() {
    if (!shared) return Promise.resolve(null);
    if (!conn) {
      conn = (async () => {
        const [A, F, U] = await Promise.all([
          import(SDK + "firebase-app.js"),
          import(SDK + "firebase-firestore-lite.js"),
          import(SDK + "firebase-auth.js")
        ]);
        const app = A.initializeApp(FB);
        const auth = U.getAuth(app);
        auth.languageCode = "ru"; // Firebase xatlari (parolni tiklash) rus tilida keladi
        let user = await new Promise((res) => { const off = U.onAuthStateChanged(auth, (u) => { off(); res(u); }); });
        if (!user) user = (await U.signInAnonymously(auth)).user;
        // uid — har safar joriy foydalanuvchidan olinadi (ro'yxatdan o'tgandan keyin o'zgarishi mumkin)
        return { F, U, auth, db: F.getFirestore(app), get uid() { return auth.currentUser ? auth.currentUser.uid : ""; } };
      })();
      conn.catch(() => { conn = null; });
    }
    return conn;
  }

  /* ---------- Ma'lumotlar (Firebase yoki shu brauzer) ---------- */
  const localComments = (movie) => store.get("animefan.c." + movie, []);
  const toMs = (v) => (v && v.toMillis ? v.toMillis() : typeof v === "number" ? v : Date.now());

  async function getComments(movie) {
    const c = await connect();
    if (!c) return localComments(movie).map((x) => Object.assign({}, x, { mine: true })).sort((a, b) => b.at - a.at);
    const { F, db, uid } = c;
    const snap = await F.getDocs(F.query(F.collection(db, "comments"), F.where("movie", "==", movie), F.limit(300)));
    return snap.docs.map((d) => {
      const x = d.data();
      return { id: d.id, name: x.name, text: x.text, spoiler: !!x.spoiler, ep: x.ep || 0, at: toMs(x.at), mine: x.uid === uid };
    }).sort((a, b) => b.at - a.at);
  }

  async function addComment(movie, data) {
    const item = { name: data.name, text: data.text, spoiler: !!data.spoiler, ep: data.ep | 0 };
    const c = await connect();
    if (!c) {
      const one = Object.assign({ id: newId(), at: Date.now() }, item);
      store.set("animefan.c." + movie, [one].concat(localComments(movie)).slice(0, 200));
      return Object.assign({ mine: true }, one);
    }
    const { F, db, uid } = c;
    const ref = await F.addDoc(F.collection(db, "comments"), Object.assign({ movie, uid, at: F.serverTimestamp() }, item));
    return Object.assign({ id: ref.id, at: Date.now(), mine: true }, item);
  }

  async function deleteComment(movie, id) {
    const c = await connect();
    if (!c) { store.set("animefan.c." + movie, localComments(movie).filter((x) => x.id !== id)); return; }
    await c.F.deleteDoc(c.F.doc(c.db, "comments", id));
  }

  async function getRating(movie) {
    const local = store.get("animefan.r." + movie, 0);
    const c = await connect();
    if (!c) return { avg: local, n: local ? 1 : 0, mine: local };
    const { F, db, uid } = c;
    const snap = await F.getDocs(F.query(F.collection(db, "ratings"), F.where("movie", "==", movie), F.limit(2000)));
    let sum = 0, n = 0, mine = 0;
    snap.docs.forEach((d) => {
      const x = d.data();
      if (typeof x.score !== "number") return;
      sum += x.score; n++;
      if (x.uid === uid) mine = x.score;
    });
    return { avg: n ? sum / n : 0, n, mine };
  }

  async function setRating(movie, score) {
    store.set("animefan.r." + movie, score);
    const c = await connect();
    if (c) {
      const { F, db, uid } = c;
      await F.setDoc(F.doc(db, "ratings", movie + "_" + uid), { movie, uid, score, at: F.serverTimestamp() });
    }
    return getRating(movie);
  }

  /* ---------- Yordamchilar ---------- */
  function ago(ts) {
    const min = Math.floor((Date.now() - ts) / 60000);
    if (min < 1) return t("ago.now");
    if (min < 60) return t("ago.min", { n: min });
    if (min < 1440) return t("ago.hour", { n: Math.floor(min / 60) });
    if (min < 1440 * 30) return t("ago.day", { n: Math.floor(min / 1440) });
    return new Date(ts).toLocaleDateString("ru-RU");
  }
  function avatar(name) {
    let h = 0;
    for (const ch of String(name)) h = (h * 31 + ch.codePointAt(0)) % 360;
    const letter = (String(name).trim()[0] || "?").toUpperCase();
    return `<span class="c-avatar" style="background:hsl(${h} 60% 45%)" aria-hidden="true">${esc(letter)}</span>`;
  }

  /* ---------- Reyting ---------- */
  function mountRating(el, movie, opts) {
    if (!el) return;
    const toast = (opts && opts.toast) || (() => {});
    const state = { avg: 0, n: 0, mine: store.get("animefan.r." + movie, 0), loading: true };
    const draw = () => {
      el.innerHTML = `
        <div class="rate-avg">
          <span class="rate-big">★ ${state.n ? state.avg.toFixed(1) : "—"}</span>
          <small>${state.n ? t("r.votes", { n: state.n }) : state.loading ? t("c.loading") : t("r.none")}</small>
        </div>
        <div class="rate-right">
          <div class="rate-label">${state.mine ? t("r.mine", { n: state.mine }) : t("r.title")}</div>
          <div class="rate-stars" role="radiogroup" aria-label="${t("r.title")}">
            ${Array.from({ length: 10 }, (_, i) => `<button type="button" class="${i < state.mine ? "on" : ""}" data-score="${i + 1}" role="radio" aria-checked="${state.mine === i + 1}" aria-label="${i + 1}" title="${i + 1} / 10">★</button>`).join("")}
          </div>
        </div>`;
    };
    const light = (n) => el.querySelectorAll("[data-score]").forEach((b) => b.classList.toggle("on", +b.dataset.score <= n));
    draw();
    el.addEventListener("mouseover", (e) => { const b = e.target.closest("[data-score]"); if (b) light(+b.dataset.score); });
    el.addEventListener("mouseleave", () => light(state.mine));
    el.addEventListener("click", async (e) => {
      const b = e.target.closest("[data-score]");
      if (!b) return;
      const score = +b.dataset.score;
      state.mine = score;
      draw();
      try {
        Object.assign(state, await setRating(movie, score), { loading: false });
        draw();
        toast(t("r.thanks"));
      } catch (err) { toast(t("c.sendError")); }
    });
    getRating(movie).then((r) => { Object.assign(state, r, { loading: false }); draw(); }, () => { state.loading = false; draw(); });
  }

  /* ---------- Izohlar ---------- */
  const accountName = () => {
    const a = window.AnimeFanAccount && window.AnimeFanAccount.user;
    return a ? String(a.name || "").slice(0, NAME_MAX) : "";
  };
  function mountComments(el, movie, opts) {
    if (!el) return;
    opts = opts || {};
    const toast = opts.toast || (() => {});
    let list = null, failed = false, shown = 15;

    el.innerHTML = `
      <h3 class="c-head">${t("c.title")} <small data-count></small></h3>
      <form class="c-form" novalidate>
        ${avatar(store.get("animefan.cname", "") || "?")}
        <div class="c-fields">
          <input class="c-name" name="cname" maxlength="${NAME_MAX}" placeholder="${t("c.name")}" value="${esc(store.get("animefan.cname", "") || accountName())}" autocomplete="nickname">
          <textarea name="ctext" maxlength="${TEXT_MAX}" rows="3" placeholder="${t("c.ph")}"></textarea>
          <div class="c-bar">
            <label class="c-check"><input type="checkbox" name="spoiler"> ${t("c.spoiler")}</label>
            <span class="c-count" data-len>0 / ${TEXT_MAX}</span>
            <button class="btn btn-primary" type="submit">${t("c.send")}</button>
          </div>
          <small class="c-rules">${t("c.rules")}${shared ? "" : " " + t("c.local")}</small>
        </div>
      </form>
      <div class="c-list" data-list><p class="c-empty">${t("c.loading")}</p></div>`;

    const form = el.querySelector("form");
    const F = form.elements;
    const listEl = el.querySelector("[data-list]");
    const countEl = el.querySelector("[data-count]");
    const lenEl = el.querySelector("[data-len]");

    const item = (c) => `
      <div class="c-item" data-id="${esc(c.id)}">
        ${avatar(c.name)}
        <div class="c-main">
          <div class="c-meta">
            <b>${esc(c.name)}</b>
            <span>${ago(c.at)}</span>
            ${c.ep ? `<span class="c-ep">${t("c.ep", { n: c.ep })}</span>` : ""}
            ${c.mine ? `<button type="button" class="c-del" data-del>${t("c.delete")}</button>` : ""}
          </div>
          <div class="c-text${c.spoiler ? " spoiler" : ""}"${c.spoiler ? ` data-spoiler data-label="${t("c.showSpoiler")}" tabindex="0" role="button"` : ""}>${esc(c.text).replace(/\n/g, "<br>")}</div>
        </div>
      </div>`;

    const drawList = () => {
      countEl.textContent = list && list.length ? list.length : "";
      if (failed) { listEl.innerHTML = `<p class="c-empty">${t("c.error")}</p>`; return; }
      if (!list) return;
      if (!list.length) { listEl.innerHTML = `<p class="c-empty">${t("c.empty")}</p>`; return; }
      listEl.innerHTML = list.slice(0, shown).map(item).join("") +
        (list.length > shown ? `<button type="button" class="btn btn-ghost c-more" data-more>${t("c.more")} (${list.length - shown})</button>` : "");
    };

    F.ctext.addEventListener("input", () => { lenEl.textContent = F.ctext.value.length + " / " + TEXT_MAX; });
    F.cname.addEventListener("input", () => { form.querySelector(".c-avatar").outerHTML = avatar(F.cname.value.trim() || "?"); });
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const name = F.cname.value.trim().slice(0, NAME_MAX) || t("c.guest");
      const text = F.ctext.value.trim().slice(0, TEXT_MAX);
      if (text.length < 2) { toast(t("c.short")); F.ctext.focus(); return; }
      if (LINK_RE.test(text) || LINK_RE.test(name)) { toast(t("c.noLinks")); return; }
      const wait = PAUSE_SEC - Math.floor((Date.now() - store.get("animefan.clast", 0)) / 1000);
      if (wait > 0) { toast(t("c.wait", { n: wait })); return; }
      const btn = form.querySelector("[type=submit]");
      btn.disabled = true;
      try {
        const c = await addComment(movie, { name, text, spoiler: F.spoiler.checked, ep: opts.ep || 0 });
        store.set("animefan.cname", F.cname.value.trim().slice(0, NAME_MAX));
        store.set("animefan.clast", Date.now());
        list = [c].concat(list || []);
        failed = false;
        F.ctext.value = "";
        F.spoiler.checked = false;
        lenEl.textContent = "0 / " + TEXT_MAX;
        drawList();
        toast(t("c.sent"));
      } catch (err) {
        toast(t("c.sendError"));
      }
      btn.disabled = false;
    });

    listEl.addEventListener("click", async (e) => {
      if (e.target.closest("[data-more]")) { shown += 20; drawList(); return; }
      const sp = e.target.closest("[data-spoiler]");
      if (sp) { sp.classList.remove("spoiler"); sp.removeAttribute("data-spoiler"); return; }
      const del = e.target.closest("[data-del]");
      if (del) {
        const id = del.closest(".c-item").dataset.id;
        if (!confirm(t("c.confirmDelete"))) return;
        try {
          await deleteComment(movie, id);
          list = list.filter((x) => x.id !== id);
          drawList();
          toast(t("c.deleted"));
        } catch (err) { toast(t("c.sendError")); }
      }
    });
    listEl.addEventListener("keydown", (e) => {
      const sp = e.target.closest("[data-spoiler]");
      if (sp && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); sp.click(); }
    });

    getComments(movie).then((l) => { list = l; drawList(); }, () => { failed = true; drawList(); });
  }

  window.AnimeFanSocial = { shared, connect, mountRating, mountComments };
})();
