/*
  RO'YXATDAN O'TISH VA KIRISH
  ---------------------------
  Firebase Authentication orqali ishlaydi (Google yoki email + parol).
  Kirgan foydalanuvchining sevimlilari, ro'yxatlari va ko'rish tarixi
  Firestore'dagi "users/{uid}" hujjatida saqlanadi — boshqa qurilmada ham ko'rinadi.

  Firebase konsolida yoqilishi kerak (README.md → "Ro'yxatdan o'tish"):
    Authentication → Sign-in method → Google va Email/Password
    Authentication → Settings → Authorized domains → animefanuz.github.io
*/
(function () {
  const S = window.AnimeFanSocial;
  const { store } = window.AnimeFanPlayer;
  const SYNC = { lists: "animefan.lists", favs: "animefan.favs", history: "animefan.history" };
  const SYNC_KEYS = Object.values(SYNC);
  const enabled = !!(S && S.shared);

  const state = { ready: !enabled, user: null };
  const emit = () => document.dispatchEvent(new CustomEvent("accountchange"));

  function info(u) {
    if (!u || u.isAnonymous) return null;
    const email = u.email || "";
    return { uid: u.uid, name: u.displayName || email.split("@")[0] || "AnimeFan", email, photo: u.photoURL || "" };
  }

  /* ---------- Bulut bilan sinxronlash ---------- */
  let pulling = false, pushTimer = 0;
  const origSet = store.set.bind(store);
  store.set = function (k, v) {
    origSet(k, v);
    if (state.user && !pulling && SYNC_KEYS.includes(k)) {
      clearTimeout(pushTimer);
      pushTimer = setTimeout(() => push().catch(() => {}), 1500);
    }
  };

  function mergeHistory(a, b) {
    const by = new Map();
    a.concat(b).forEach((x) => {
      if (!x || !x.id) return;
      const old = by.get(x.id);
      if (!old || (x.at || 0) > (old.at || 0)) by.set(x.id, x);
    });
    return [...by.values()].sort((x, y) => (y.at || 0) - (x.at || 0)).slice(0, 60);
  }

  async function push() {
    if (!state.user) return;
    const c = await S.connect();
    await c.F.setDoc(c.F.doc(c.db, "users", state.user.uid), {
      name: String(state.user.name).slice(0, 60),
      lists: store.get(SYNC.lists, {}),
      favs: store.get(SYNC.favs, {}),
      history: store.get(SYNC.history, []).slice(0, 60),
      at: c.F.serverTimestamp()
    });
  }

  async function pull() {
    if (!state.user) return;
    const c = await S.connect();
    let cloud = {};
    try {
      const snap = await c.F.getDoc(c.F.doc(c.db, "users", state.user.uid));
      if (snap.exists()) cloud = snap.data() || {};
    } catch (e) {}
    pulling = true;
    origSet(SYNC.lists, Object.assign({}, cloud.lists || {}, store.get(SYNC.lists, {})));
    origSet(SYNC.favs, Object.assign({}, cloud.favs || {}, store.get(SYNC.favs, {})));
    origSet(SYNC.history, mergeHistory(cloud.history || [], store.get(SYNC.history, [])));
    pulling = false;
    await push().catch(() => {});
  }

  async function setUser(u) {
    const next = info(u);
    const changed = (next && next.uid) !== (state.user && state.user.uid);
    state.user = next;
    state.ready = true;
    origSet("animefan.acc.in", !!next);
    if (next && changed) await pull().catch(() => {});
    emit();
  }

  /* ---------- Ishga tushirish ---------- */
  async function init() {
    if (!enabled) { emit(); return; }
    try {
      const c = await S.connect();
      c.U.onAuthStateChanged(c.auth, (u) => {
        if (!u) { c.U.signInAnonymously(c.auth).catch(() => {}); return; } // izoh va baholar ishlashi uchun
        setUser(u);
      });
    } catch (e) { state.ready = true; emit(); }
  }

  /* ---------- Kirish usullari ---------- */
  // Anonim foydalanuvchini doimiy akkauntga "bog'laymiz" — shunda oldin yozgan izohlari unga qoladi
  async function withGoogle() {
    const c = await S.connect();
    const provider = new c.U.GoogleAuthProvider();
    const cur = c.auth.currentUser;
    try {
      if (cur && cur.isAnonymous) await c.U.linkWithPopup(cur, provider);
      else await c.U.signInWithPopup(c.auth, provider);
    } catch (err) {
      if (err && err.code === "auth/credential-already-in-use") {
        const cred = c.U.GoogleAuthProvider.credentialFromError(err);
        if (!cred) throw err;
        await c.U.signInWithCredential(c.auth, cred);
      } else throw err;
    }
    await c.auth.currentUser.reload().catch(() => {});
    await setUser(c.auth.currentUser);
  }

  async function register(name, email, password) {
    const c = await S.connect();
    const cur = c.auth.currentUser;
    if (cur && cur.isAnonymous) await c.U.linkWithCredential(cur, c.U.EmailAuthProvider.credential(email, password));
    else await c.U.createUserWithEmailAndPassword(c.auth, email, password);
    await c.U.updateProfile(c.auth.currentUser, { displayName: name });
    await setUser(c.auth.currentUser);
  }

  async function login(email, password) {
    const c = await S.connect();
    await c.U.signInWithEmailAndPassword(c.auth, email, password);
    await setUser(c.auth.currentUser);
  }

  async function resetPassword(email) {
    const c = await S.connect();
    await c.U.sendPasswordResetEmail(c.auth, email);
  }

  async function logout() {
    const c = await S.connect();
    await push().catch(() => {});
    state.user = null;
    // Ro'yxatlar akkauntda saqlangan — shu qurilmadan tozalanadi (boshqa odam ko'rmasligi uchun)
    pulling = true;
    SYNC_KEYS.forEach((k) => origSet(k, k === SYNC.history ? [] : {}));
    pulling = false;
    await c.U.signOut(c.auth);
    emit();
  }

  window.AnimeFanAccount = {
    enabled,
    get ready() { return state.ready; },
    get user() { return state.user; },
    withGoogle, register, login, resetPassword, logout
  };
  // Sahifa yuklanib, brauzer bo'sh qolgach ulanamiz — sayt sekinlashmasligi uchun.
  // Oldin akkauntga kirgan bo'lsa — tezroq (tepadagi tugmada ismi chiqishi uchun).
  const wasIn = store.get("animefan.acc.in", false);
  const later = () => setTimeout(() => (window.requestIdleCallback ? requestIdleCallback(init, { timeout: 6000 }) : init()), wasIn ? 300 : 2500);
  if (document.readyState === "complete") later();
  else window.addEventListener("load", later, { once: true });
})();
