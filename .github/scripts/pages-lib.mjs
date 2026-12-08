/*
  Har bir video uchun alohida sahifa (masalan /anime/jujutsu-kaisen/) yasaydigan funksiyalar.
  Nima uchun kerak:
    - Telegram'da havola ulashilganda — anime rasmi, nomi va tavsifi chiqadi (umumiy sayt rasmi emas);
    - Google har bir animeni alohida topa oladi (#/watch/... manzillarini Google ko'rmaydi).
  Sahifa — index.html ning nusxasi, faqat <head> dagi ma'lumotlar shu animeniki bilan almashtiriladi.
  Ochilganda sayt o'zi shu animening tomosha sahifasini ko'rsatadi.
  Bu fayl ham brauzerda, ham GitHub Actions (Node) da ishlaydi.
*/
export const SITE = "https://animefanuz.github.io";

const esc = (s) => String(s == null ? "" : s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const ytId = (u) => (String(u || "").match(/(?:v=|youtu\.be\/|embed\/)([\w-]{11})/) || [])[1] || "";
const cut = (s, n) => (s.length > n ? s.slice(0, n - 1).replace(/\s+\S*$/, "") + "…" : s);
const TYPE = { anime: "anime", multfilm: "multfilm", kino: "kino" };

export const pagePath = (m) => `${TYPE[m.type] || "anime"}/${m.id}/`;
export const pageUrl = (m) => `${SITE}/${pagePath(m)}`;

function imageOf(m) {
  if (m.poster && /^https:\/\//.test(m.poster)) return m.poster;
  const id = ytId(((m.episodes && m.episodes[0]) || m).youtube);
  return id ? `https://i.ytimg.com/vi/${id}/hqdefault.jpg` : `${SITE}/img/app/share.png`;
}

export function animePage(indexHtml, m, ruDesc) {
  const url = pageUrl(m);
  const kind = TYPE[m.type] || "anime";
  const name = m.title + (m.alt ? ` (${m.alt})` : "");
  // Yaponcha ovozli, ruscha subtitrli anime (sub: true) — sarlavhada shuni aniq yozamiz
  const title = m.sub ? `${name} — ruscha subtitr bilan anime | AnimeFan` : `${name} — rus tilida ${kind} | AnimeFan`;
  const desc = cut(String(m.desc || ""), 190);
  const img = imageOf(m);
  const eps = m.episodes ? m.episodes.length : 1;

  const ld = {
    "@context": "https://schema.org",
    "@type": m.format === "Film" ? "Movie" : "TVSeries",
    name: m.title,
    alternateName: [m.alt, m.orig].filter(Boolean),
    description: m.desc || "",
    image: img,
    url,
    inLanguage: m.sub ? "ja" : "ru",
    ...(m.sub ? { subtitleLanguage: "ru" } : {}),
    genre: m.genres || [],
    ...(m.year ? { datePublished: String(m.year) } : {}),
    ...(m.studio ? { productionCompany: { "@type": "Organization", name: m.studio } } : {}),
    ...(m.format !== "Film" ? { numberOfEpisodes: m.total || eps } : {}),
    ...(m.age ? { contentRating: m.age } : {})
  };

  const seo = [
    `<link rel="canonical" href="${url}">`,
    `<meta property="og:type" content="${m.format === "Film" ? "video.movie" : "video.tv_show"}">`,
    `<meta property="og:site_name" content="AnimeFan">`,
    `<meta property="og:locale" content="uz_UZ">`,
    `<meta property="og:title" content="${esc(name)}">`,
    `<meta property="og:description" content="${esc(desc)}">`,
    `<meta property="og:url" content="${url}">`,
    `<meta property="og:image" content="${esc(img)}">`,
    `<meta name="twitter:card" content="summary_large_image">`,
    `<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, "\\u003c")}</script>`
  ].map((l) => "  " + l).join("\n");

  // Google JavaScript'siz ham ko'rishi uchun — oddiy matn (sayt ochilgach bu joy o'z-o'zidan almashadi)
  const pre = `
    <article class="seo-pre">
      <h1>${esc(name)}</h1>
      <p>${esc(m.desc || "")}</p>
      ${ruDesc ? `<p lang="ru">${esc(ruDesc)}</p>` : ""}
      <p>${esc([m.year, (m.genres || []).join(", "), m.lang, m.age].filter(Boolean).join(" · "))}</p>
    </article>`;

  let html = indexHtml
    .replace("<head>", `<head>\n  <base href="/">`)
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(title)}</title>`)
    .replace(/<meta name="description" content="[^"]*">/, `<meta name="description" content="${esc(desc)}">`)
    .replace(/(<!-- seo:start[\s\S]*?-->)[\s\S]*?(<!-- seo:end -->)/, `$1\n${seo}\n  $2`)
    .replace(/<main id="app"><\/main>/, `<main id="app">${pre}\n  </main>`)
    // Manzil oxiriga #/watch/<id> qo'shamiz — sayt shu animeni ochadi
    .replace("<body>", `<body>\n  <script>if (!location.hash || location.hash === "#") history.replaceState(null, "", location.pathname + location.search + "#/watch/${m.id}");</script>`);
  return html;
}

export function sitemap(movies) {
  const today = new Date().toISOString().slice(0, 10);
  const urls = [`  <url><loc>${SITE}/</loc><lastmod>${today}</lastmod><priority>1.0</priority></url>`]
    .concat(movies.map((m) => `  <url><loc>${pageUrl(m)}</loc>${m.added ? `<lastmod>${m.added}</lastmod>` : ""}<priority>${m.type === "anime" ? "0.9" : "0.6"}</priority></url>`));
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("\n")}\n</urlset>\n`;
}

export const robots = () => `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`;
