/*
  AnimeFan ilovasi (PWA) uchun service worker.
  - Versiya raqamli fayllar (css/js?v=...) va saytning rasmlari — telefonda saqlangan nusxadan darhol ochiladi
    (ular o'zgarmaydi: yangilansa, index.html dagi v= raqami o'zgaradi va yangi fayl yuklanadi).
  - Sahifaning o'zi (HTML) va boshqa fayllar — avval internetdan; internet 4 soniyada javob bermasa
    yoki yo'q bo'lsa — saqlangan nusxadan. Shuning uchun sekin internetda ham sayt "qotib" qolmaydi.
  - YouTube, Firebase va boshqa saytlarning so'rovlariga tegmaydi.
*/
const CACHE = "animefan-v2";
const SHELL = ["/", "/index.html", "/manifest.webmanifest", "/img/logo.svg", "/img/app/icon-192.png", "/img/app/icon-512.png"];
const NET_TIMEOUT = 4000;

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL)).catch(() => {}).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

const put = (req, res) => {
  if (res && res.ok && res.type === "basic") {
    const copy = res.clone();
    caches.open(CACHE).then((c) => c.put(req, copy)).catch(() => {});
  }
  return res;
};

// Avval saqlangan nusxa, bo'lmasa — internet
async function cacheFirst(req) {
  const hit = await caches.match(req);
  if (hit) return hit;
  return put(req, await fetch(req));
}

// Avval internet (4 soniya kutamiz), keyin saqlangan nusxa
async function networkFirst(req) {
  const net = fetch(req).then((res) => put(req, res));
  net.catch(() => {}); // keyinroq xato bersa ham konsolni to'ldirmasin
  const timeout = new Promise((res) => setTimeout(() => res(null), NET_TIMEOUT));
  try {
    const first = await Promise.race([net, timeout]);
    if (first) return first;
    const cached = await caches.match(req, { ignoreSearch: req.mode === "navigate" });
    return cached || (await net); // saqlangani yo'q bo'lsa — internetni kutishda davom etamiz
  } catch (err) {
    const cached = await caches.match(req, { ignoreSearch: req.mode === "navigate" });
    if (cached) return cached;
    if (req.mode === "navigate") {
      const shell = (await caches.match("/index.html")) || (await caches.match("/"));
      if (shell) return shell;
    }
    return new Response("Internet yo'q / Нет интернета", { status: 503, headers: { "Content-Type": "text/plain; charset=utf-8" } });
  }
}

self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return; // boshqa saytlar — o'z holicha
  const versioned = url.searchParams.has("v") && /\.(css|js)$/.test(url.pathname);
  const image = /^\/img\//.test(url.pathname);
  e.respondWith(versioned || image ? cacheFirst(req).catch(() => networkFirst(req)) : networkFirst(req));
});
