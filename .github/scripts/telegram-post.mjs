/*
  AnimeFan → Telegram kanal
  -------------------------
  Saytga yangi video, yangi qism yoki yangi maqola qo'shilganda (js/data.js yoki js/articles.js o'zgarganda)
  shu skript GitHub Actions'da ishga tushadi va ularni Telegram kanalga joylaydi.

  Kerak:
    - GitHub → Settings → Secrets and variables → Actions → TELEGRAM_BOT_TOKEN (BotFather bergan token)
    - js/config.js → telegram.channel (kanal manzili, masalan "animefanuz")
    - bot kanalga admin qilingan bo'lishi ("Post messages" huquqi bilan)
*/
import { execSync } from "node:child_process";
import { readFileSync } from "node:fs";
import vm from "node:vm";

const TOKEN = String(process.env.TELEGRAM_BOT_TOKEN || "").trim().replace(/^["']|["']$/g, "");
const BEFORE = process.env.BEFORE_SHA || "";
const MANUAL = (process.env.MANUAL_IDS || "").trim();
const EVENT = process.env.EVENT || "push";
const DRY = !!process.env.DRY_RUN;
const SITE = "https://animefanuz.github.io";
const MAX_POSTS = 10;

/* ---------- Fayllarni o'qish ---------- */
function evalWindow(code) {
  if (!code) return {};
  const sandbox = { window: {} };
  vm.runInNewContext(code, sandbox, { timeout: 2000 });
  return sandbox.window;
}
const readNow = (path) => { try { return readFileSync(path, "utf8"); } catch { return ""; } };
const readAt = (sha, path) => {
  if (!sha || /^0+$/.test(sha)) return "";
  try { return execSync(`git show ${sha}:${path}`, { encoding: "utf8", maxBuffer: 20e6, stdio: ["ignore", "pipe", "ignore"] }); } catch { return ""; }
};

const config = evalWindow(readNow("js/config.js")).SITE_CONFIG || {};
const channelRaw = String((config.telegram && config.telegram.channel) || "").trim();
const CHAT = channelRaw.replace(/^https?:\/\/t\.me\//i, "").replace(/^@/, "");

// Kanalga faqat anime joylanadi (multfilm va kinolar post qilinmaydi)
const ONLY_TYPES = ["anime"];
const allNowMovies = evalWindow(readNow("js/data.js")).MOVIES || [];
const nowMovies = allNowMovies.filter((m) => ONLY_TYPES.includes(m.type));
// Maqola faqat muqovasi anime bo'lsa joylanadi
const nowArts = (evalWindow(readNow("js/articles.js")).ARTICLES || []).filter((a) => nowMovies.some((m) => m.id === a.cover));

/* ---------- Matn tayyorlash ---------- */
const esc = (s) => String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const cut = (s, n) => (s.length > n ? s.slice(0, n - 1).replace(/\s+\S*$/, "") + "…" : s);
const ytId = (url) => (String(url || "").match(/(?:v=|youtu\.be\/|embed\/)([\w-]{11})/) || [])[1] || "";
const TYPE = { anime: ["🎌", "Anime"], multfilm: ["🧸", "Multfilm"], kino: ["🎬", "Kino"] };

async function posterOf(m) {
  const first = (m.episodes && m.episodes[0]) || m;
  const id = ytId(first.youtube);
  if (m.poster && /^https:\/\//.test(m.poster)) return m.poster;
  if (!id) return "";
  const hd = `https://i.ytimg.com/vi/${id}/maxresdefault.jpg`;
  try { const r = await fetch(hd, { method: "HEAD" }); if (r.ok) return hd; } catch {}
  return `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
}

function movieCaption(m, headline) {
  const [emoji, typeName] = TYPE[m.type] || ["🎞", "Video"];
  const meta = [typeName, m.year, (m.genres || []).slice(0, 3).join(", ")].filter(Boolean).join(" · ");
  const n = m.episodes ? m.episodes.length : 1;
  const eps = n > 1 && !m.versions ? `\n📺 ${n} ${m.format === "Film" ? "qismli film" : "ta qism"}` : "";
  const lines = [
    headline ? `<b>${esc(headline)}</b>\n` : "",
    `${emoji} <b>${esc(m.title)}</b>`,
    m.alt ? `<i>${esc(m.alt)}</i>` : "",
    "",
    `🏷 ${esc(meta)}` + (m.age ? ` · ${esc(m.age)}` : ""),
    m.sub ? "🗣 Yaponcha ovoz, ruscha subtitr" + eps
      : m.ruAudio ? "🗣 Rasmiy ruscha ovoz (saytda «⚙ Ovozni tanlash» tugmasi bilan yoqiladi)" + eps
      : m.lang ? `🗣 ${esc(m.lang)}` + eps : eps.trim(),
    "",
    esc(cut(m.desc || "", 420)),
    "",
    `#${m.type || "video"}${m.sub ? " #subtitr" : ""} #animefan`
  ];
  return lines.filter((l, i, a) => !(l === "" && a[i - 1] === "")).join("\n").trim();
}

function articleCaption(a) {
  const t = Array.isArray(a.title) ? a.title[0] : a.title;
  const intro = Array.isArray(a.intro) ? a.intro[0] : a.intro;
  return [`📰 <b>${esc(t)}</b>`, "", esc(cut(intro || "", 600)), "", "#maqola #animefan"].join("\n");
}

/* ---------- Telegram ---------- */
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
async function tg(method, body) {
  if (DRY) { console.log(`\n[SINOV] ${method}\n` + JSON.stringify(body, null, 2)); return { ok: true }; }
  for (let attempt = 0; attempt < 3; attempt++) {
    const r = await fetch(`https://api.telegram.org/bot${TOKEN}/${method}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body)
    });
    const j = await r.json().catch(() => ({}));
    if (j.ok) return j;
    if (j.parameters && j.parameters.retry_after) { await sleep((j.parameters.retry_after + 1) * 1000); continue; }
    throw new Error(`${method}: ${j.description || r.status}`);
  }
  throw new Error(`${method}: juda ko'p urinish`);
}
const button = (text, url) => ({ inline_keyboard: [[{ text, url }]] });

async function postPhoto(photo, caption, btnText, url) {
  const base = { chat_id: "@" + CHAT, caption, parse_mode: "HTML", reply_markup: button(btnText, url) };
  if (photo) {
    try { return await tg("sendPhoto", Object.assign({ photo }, base)); }
    catch (e) { console.log("Rasm bilan bo'lmadi, matn yuboriladi:", e.message); }
  }
  return tg("sendMessage", { chat_id: "@" + CHAT, text: caption, parse_mode: "HTML", reply_markup: button(btnText, url) });
}

/* ---------- Asosiy ish ---------- */
async function main() {
  if (!CHAT) { console.log("js/config.js → telegram.channel bo'sh — post qilinmaydi."); return; }
  if (!TOKEN && !DRY) { console.log("TELEGRAM_BOT_TOKEN topilmadi (GitHub → Settings → Secrets) — post qilinmaydi."); return; }

  const jobs = [];
  if (EVENT === "workflow_dispatch") {
    if (!MANUAL) {
      jobs.push({ kind: "text", text: "✅ <b>AnimeFan</b> boti ishlayapti!\n\nSaytga yangi video qo'shilganda shu kanalda darhol e'lon qilinadi.\n\n🌐 " + SITE });
    } else {
      MANUAL.split(/[\s,]+/).filter(Boolean).forEach((id) => {
        const m = nowMovies.find((x) => x.id === id);
        const a = nowArts.find((x) => x.id === id);
        if (m) jobs.push({ kind: "movie", m });
        else if (a) jobs.push({ kind: "article", a });
        else if (allNowMovies.some((x) => x.id === id)) console.log("O'tkazib yuborildi (anime emas):", id);
        else console.log("Topilmadi:", id);
      });
    }
  } else {
    const oldMovies = evalWindow(readAt(BEFORE, "js/data.js")).MOVIES;
    const oldArts = evalWindow(readAt(BEFORE, "js/articles.js")).ARTICLES;
    // eski holatda boshqa turda bo'lib, endi animega aylangan video ham "yangi" hisoblanadi
    if (!oldMovies) { console.log("Oldingi holat topilmadi — hech narsa post qilinmaydi."); return; }
    const oldById = new Map(oldMovies.filter((m) => ONLY_TYPES.includes(m.type)).map((m) => [m.id, m]));
    nowMovies.forEach((m) => {
      const old = oldById.get(m.id);
      if (!old) { jobs.push({ kind: "movie", m }); return; }
      const n0 = old.episodes ? old.episodes.length : 1;
      const n1 = m.episodes ? m.episodes.length : 1;
      if (m.episodes && n1 > n0) jobs.push({ kind: "episodes", m, from: n0 });
    });
    const oldArtIds = new Set((oldArts || []).map((a) => a.id));
    nowArts.forEach((a) => { if (oldArts && !oldArtIds.has(a.id)) jobs.push({ kind: "article", a }); });
  }

  if (!jobs.length) { console.log("Yangi narsa yo'q."); return; }
  console.log(`Post qilinadi: ${Math.min(jobs.length, MAX_POSTS)} ta (jami yangilik: ${jobs.length})`);

  for (const job of jobs.slice(0, MAX_POSTS)) {
    if (job.kind === "text") {
      await tg("sendMessage", { chat_id: "@" + CHAT, text: job.text, parse_mode: "HTML", reply_markup: button("🌐 Saytni ochish", SITE) });
    } else if (job.kind === "movie") {
      const m = job.m;
      await postPhoto(await posterOf(m), movieCaption(m, "🆕 Saytga yangi qo'shildi!"), "▶️ Ko'rish", `${SITE}/${m.type}/${m.id}/`);
    } else if (job.kind === "episodes") {
      const m = job.m;
      const added = m.episodes.slice(job.from).map((e) => e.title).filter(Boolean);
      const head = added.length === 1 ? `🆕 Yangi qism: ${added[0]}` : `🆕 ${added.length} ta yangi qism qo'shildi`;
      await postPhoto(await posterOf(m), movieCaption(m, head), "▶️ Ko'rish", `${SITE}/${m.type}/${m.id}/#/watch/${m.id}/${job.from + 1}`);
    } else if (job.kind === "article") {
      const a = job.a;
      const cover = nowMovies.find((x) => x.id === a.cover);
      await postPhoto(cover ? await posterOf(cover) : "", articleCaption(a), "📖 O'qish", `${SITE}/#/maqola/${a.id}`);
    }
    console.log("Yuborildi:", job.kind, (job.m || job.a || {}).id || "");
    await sleep(3500);
  }

  if (jobs.length > MAX_POSTS) {
    await tg("sendMessage", {
      chat_id: "@" + CHAT,
      text: `🔥 Saytga yana <b>${jobs.length - MAX_POSTS} ta</b> yangi video qo'shildi! Hammasini saytda ko'ring 👇`,
      parse_mode: "HTML",
      reply_markup: button("🆕 Yangi qo'shilganlar", `${SITE}/#/katalog?sort=new`)
    });
  }
}

// Xatoni sabab va yechimi bilan Actions sahifasining o'zida ko'rsatamiz
function hintFor(msg) {
  if (/unauthorized|404: not found/i.test(msg)) return "Token noto'g'ri. GitHub → Settings → Secrets → TELEGRAM_BOT_TOKEN ni BotFather bergan token bilan qayta saqlang (bo'sh joy va qo'shtirnoqsiz).";
  if (/chat not found/i.test(msg)) return "Kanal topilmadi. Kanal ommaviy (public) ekanini, js/config.js dagi manzil to'g'riligini va bot kanalga admin qilinganini tekshiring.";
  if (/not a member|not enough rights|have no rights|need administrator|forbidden/i.test(msg)) return "Botga kanalda xabar yozish huquqi yo'q. Kanal → Administratorlar → botni qo'shing va 'Post messages' huquqini yoqing.";
  return "Kutilmagan xato. Shu matnni Claude'ga yuboring.";
}
main().catch((e) => {
  const msg = String(e && e.message || e).split(TOKEN || "\u0000").join("***");
  console.log(`::error title=Telegram xatosi::${msg} | ${hintFor(msg)}`);
  process.exit(1);
});
