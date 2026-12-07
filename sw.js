/*
  AnimeFan ilovasi (PWA) uchun service worker.
  - Saytning o'z fayllari (HTML, CSS, JS, rasmlar) avval internetdan olinadi, internet bo'lmasa — saqlangan nusxadan.
    Shuning uchun yangilanishlar darhol ko'rinadi, internet uzilsa ham ilova ochiladi.
  - YouTube, Firebase va boshqa saytlarning so'rovlariga tegmaydi.
*/
const CACHE = "animefan-v1";
const SHELL = ["/", "/index.html", "/manifest.webmanifest", "/img/logo.svg", "/img/app/icon-192.png", "/img/app/icon-512.png"];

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

self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return; // boshqa saytlar — o'z holicha

  e.respondWith((async () => {
    try {
      const res = await fetch(req);
      if (res.ok && res.type === "basic") {
        const copy = res.clone();
        caches.open(CACHE).then((c) => c.put(req, copy)).catch(() => {});
      }
      return res;
    } catch (err) {
      const cached = await caches.match(req, { ignoreSearch: req.mode === "navigate" });
      if (cached) return cached;
      if (req.mode === "navigate") {
        const shell = (await caches.match("/index.html")) || (await caches.match("/"));
        if (shell) return shell;
      }
      return new Response("Internet yo'q / Нет интернета", { status: 503, headers: { "Content-Type": "text/plain; charset=utf-8" } });
    }
  })());
});
