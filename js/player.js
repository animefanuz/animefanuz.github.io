/* AnimeFan video pleer: tezlik 0.5x–2x, sifat 144p–1080p, klaviatura, to'liq ekran */
(function () {
  const SPEEDS = [0.5, 0.75, 1, 1.25, 1.5, 1.75, 2];
  const QUALITIES = [1080, 720, 480, 360, 240, 144];

  const ICON = {
    play: '<svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>',
    pause: '<svg viewBox="0 0 24 24"><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/></svg>',
    back: '<svg viewBox="0 0 24 24"><path d="M11.99 5V1l-5 5 5 5V7c3.31 0 6 2.69 6 6s-2.69 6-6 6-6-2.69-6-6h-2c0 4.42 3.58 8 8 8s8-3.58 8-8-3.58-8-8-8z"/><text x="12" y="16" font-size="6.5" text-anchor="middle" fill="#fff" font-family="Inter,sans-serif" font-weight="700">10</text></svg>',
    fwd: '<svg viewBox="0 0 24 24"><path d="M12.01 5V1l5 5-5 5V7c-3.31 0-6 2.69-6 6s2.69 6 6 6 6-2.69 6-6h2c0 4.42-3.58 8-8 8s-8-3.58-8-8 3.58-8 8-8z"/><text x="12" y="16" font-size="6.5" text-anchor="middle" fill="#fff" font-family="Inter,sans-serif" font-weight="700">10</text></svg>',
    vol: '<svg viewBox="0 0 24 24"><path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3A4.5 4.5 0 0 0 14 7.97v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z"/></svg>',
    mute: '<svg viewBox="0 0 24 24"><path d="M16.5 12A4.5 4.5 0 0 0 14 7.97v2.21l2.45 2.45c.03-.2.05-.41.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51A8.8 8.8 0 0 0 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3 3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06a8.99 8.99 0 0 0 3.69-1.81L19.73 21 21 19.73l-9-9L4.27 3zM12 4 9.91 6.09 12 8.18V4z"/></svg>',
    pip: '<svg viewBox="0 0 24 24"><path d="M19 7h-8v6h8V7zm2-4H3c-1.1 0-2 .9-2 2v14c0 1.1.9 1.98 2 1.98h18c1.1 0 2-.88 2-1.98V5c0-1.1-.9-2-2-2zm0 16.01H3V4.98h18v14.03z"/></svg>',
    fs: '<svg viewBox="0 0 24 24"><path d="M7 14H5v5h5v-2H7v-3zm-2-4h2V7h3V5H5v5zm12 7h-3v2h5v-5h-2v3zM14 5v2h3v3h2V5h-5z"/></svg>',
    fsExit: '<svg viewBox="0 0 24 24"><path d="M5 16h3v3h2v-5H5v2zm3-8H5v2h5V5H8v3zm6 11h2v-3h3v-2h-5v5zm2-11V5h-2v5h5V8h-3z"/></svg>'
  };

  const fmt = (s) => {
    if (!isFinite(s)) return "0:00";
    s = Math.floor(s);
    const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), sec = s % 60;
    return (h ? h + ":" + String(m).padStart(2, "0") : m) + ":" + String(sec).padStart(2, "0");
  };
  const L = (k) => (window.AF_I18N ? window.AF_I18N.t(k) : k); // tarjima
  const nearestQuality = (h) => QUALITIES.reduce((a, b) => (Math.abs(b - h) < Math.abs(a - h) ? b : a));
  const store = {
    get(k, d) { try { const v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  };

  /* ---------- YouTube ---------- */
  // Istalgan YouTube havolasidan video ID ni ajratib oladi
  function ytId(s) {
    if (!s) return "";
    s = String(s).trim();
    if (/^[\w-]{11}$/.test(s)) return s;
    const m = s.match(/(?:v=|youtu\.be\/|embed\/|shorts\/|live\/)([\w-]{11})/);
    return m ? m[1] : "";
  }

  let ytReady = null;
  function loadYT() {
    if (ytReady) return ytReady;
    ytReady = new Promise((res) => {
      if (window.YT && window.YT.Player) return res();
      const prev = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => { if (prev) prev(); res(); };
      const s = document.createElement("script");
      s.src = "https://www.youtube.com/iframe_api";
      document.head.appendChild(s);
    });
    return ytReady;
  }

  const YT_ERRORS = { 2: "p.err2", 5: "p.err5", 100: "p.err100", 101: "p.err101", 150: "p.err101", 153: "p.err153" };

  /*
    YouTube videolari uchun pleyer.
    - Video boshlanishidan oldin: o'zimizning muqova (video rasmi) va o'zimizning "Ko'rish" tugmasi.
      YouTube pleyeri faqat tugma bosilgandan keyin yuklanadi (sahifa ham tezroq ochiladi).
    - Video ostida: o'zimizning boshqaruv paneli (pauza, ±10 soniya, vaqt chizig'i, ovoz, tezlik, to'liq ekran).
      YouTube'ning o'z tugmalari rasmiy "controls: 0" sozlamasi bilan o'chirilgan.
    - DIQQAT: video ijro etilayotganda YouTube o'zi ko'rsatadigan narsalarni (nomi, kanal, logotip)
      ustidan yopish YouTube qoidalariga zid — buni qilsak, YouTube saytdagi videolarni bloklashi mumkin.
  */
  function createYouTube(container, movie, opts) {
    const id = ytId(movie.youtube);
    const cover = id ? `https://i.ytimg.com/vi/${id}/maxresdefault.jpg` : "";
    // Tomoshabin avval «⚙ Ovozni tanlash» orqali ruscha ovozni tanlagan bo'lsa — ruscha ovozli videoda subtitrni majburan yoqmaymiz
    const ruChosen = !!movie.ruAudio && store.get("animefan.ruAudioSet", false);
    const coverFb = id ? `https://i.ytimg.com/vi/${id}/hqdefault.jpg` : "";
    container.innerHTML = `
      <div class="player yt" tabindex="-1">
        <div class="yt-stage">
          <div class="yt-frame"></div>
          <button type="button" class="yt-cover" aria-label="${L("p.play")}">
            ${cover ? `<img src="${cover}" data-fb="${coverFb}" alt="" onerror="retryImg(this)">` : ""}
            ${opts.title ? `<span class="yt-cover-title">${String(opts.title).replace(/[<>&"]/g, "")}</span>` : ""}
            <span class="yt-cover-play">${ICON.play.replace("<svg", '<svg width="40" height="40" fill="#fff"')}</span>
          </button>
          <div class="yt-msg" hidden></div>
        </div>
        ${movie.ruAudio ? `<div class="p-audio-hint"></div>` : ""}
        <div class="yt-controls">
          <div class="p-skip-row" hidden><button type="button" class="p-skip" data-act="skipop">⏭ ${L("p.skipOp")}</button></div>
          <div class="p-bar"><div class="p-buf"></div><div class="p-prog"></div><div class="p-hover-time"></div></div>
          <div class="p-row">
            <button type="button" class="p-btn" data-act="play" title="${L("p.play")}">${ICON.play}</button>
            <button type="button" class="p-btn" data-act="back" title="${L("p.back")}">${ICON.back}</button>
            <button type="button" class="p-btn" data-act="fwd" title="${L("p.fwd")}">${ICON.fwd}</button>
            <button type="button" class="p-btn" data-act="mute" title="${L("p.mute")}">${ICON.vol}</button>
            <input class="p-vol" type="range" min="0" max="100" step="5" aria-label="${L("p.volume")}">
            <span class="p-time">0:00 / 0:00</span>
            <span class="p-spacer"></span>
            ${movie.cc ? `<button type="button" class="p-chip p-cc${ruChosen ? "" : " on"}" data-act="cc" title="${L("p.cc")}">${String(movie.cc).toUpperCase()} sub</button>` : ""}
            <button type="button" class="p-chip" data-act="speed" title="${L("p.speed")}">1x</button>
            <button type="button" class="p-btn" data-act="fs" title="${L("p.fs")}">${ICON.fs}</button>
          </div>
        </div>
      </div>`;
    const root = container.querySelector(".player");
    const $ = (s) => root.querySelector(s);
    const msg = $(".yt-msg"), coverBtn = $(".yt-cover"), skipRow = $(".p-skip-row");
    const btnPlay = $('[data-act="play"]'), btnMute = $('[data-act="mute"]'), btnFs = $('[data-act="fs"]'), chipSpeed = $('[data-act="speed"]');
    const bar = $(".p-bar"), prog = $(".p-prog"), buf = $(".p-buf"), hoverT = $(".p-hover-time"), timeEl = $(".p-time"), vol = $(".p-vol");
    const posKey = "animefan.pos." + movie.id, pctKey = "animefan.pct." + movie.id;
    // Bitta uzun rasmiy videoning bir bo'lagi (qismi): from — boshlanish, to — tugash soniyasi.
    // Pleyerdagi vaqt, chiziq va saqlangan joy shu bo'lakka nisbatan hisoblanadi.
    const segFrom = Math.max(0, +movie.from || 0), segTo = +movie.to || 0;
    const segDur = () => (segTo ? segTo - segFrom : Math.max(0, (yt.getDuration() || 0) - segFrom));
    const segPos = () => Math.max(0, (yt.getCurrentTime() || 0) - segFrom);
    let yt = null, ready = false, timer = null, tick = null, destroyed = false, started = false, segEnded = false;
    // Opening vaqti (videoning o'z soniyalarida): data.js dagi OPENINGS ro'yxatidan.
    // Kalit — video ID, uzun videodan kesilgan qism uchun esa "ID@boshlanish_soniyasi".
    const op = (window.OPENINGS || {})[id + (segFrom ? "@" + segFrom : "")] || null;
    let opAutoDone = false;
    let speed = store.get("animefan.speed", 1);
    vol.value = store.get("animefan.volume", 100);
    chipSpeed.textContent = speed + "x";

    const save = () => {
      if (!ready || !yt.getCurrentTime || segEnded) return;
      const t = segPos(), d = segDur();
      if (t > 0) { store.set(posKey, t); if (d) store.set(pctKey, Math.min(1, t / d)); }
    };
    const finish = () => {
      if (segEnded) return;
      segEnded = true;
      store.set(posKey, 0); store.set(pctKey, 1);
      if (opts.onEnded) opts.onEnded();
    };
    const fail = (text) => {
      msg.hidden = false;
      coverBtn.hidden = true;
      msg.innerHTML = `<p>${text}</p><a class="btn btn-primary" href="https://www.youtube.com/watch?v=${id}" target="_blank" rel="noopener">${L("p.openSource")}</a>`;
    };
    const isPlaying = () => ready && yt.getPlayerState() === YT.PlayerState.PLAYING;
    const drawPlay = () => {
      const on = isPlaying();
      btnPlay.innerHTML = on ? ICON.pause : ICON.play;
      btnPlay.setAttribute("aria-pressed", String(on));
      root.classList.toggle("playing", on);
    };
    const drawVol = () => {
      const muted = ready && yt.isMuted();
      btnMute.innerHTML = muted || +vol.value === 0 ? ICON.mute : ICON.vol;
    };
    const drawTime = () => {
      if (!ready) return;
      // Bo'lak oxiriga yetdi — to'xtatamiz (keyingi qismga o'tish shu yerdan boshlanadi)
      if (segTo && (yt.getCurrentTime() || 0) >= segTo - 0.3 && !segEnded) { yt.pauseVideo(); finish(); }
      if (op) {
        const now = yt.getCurrentTime() || 0, inOp = now >= op[0] - 0.5 && now < op[1] - 1.5;
        // Sozlamalarda "avtomatik o'tkazish" yoqilgan bo'lsa — openingga yetganda o'zi o'tib ketadi (bir marta)
        if (inOp && !opAutoDone && store.get("animefan.skipop", false) && isPlaying()) { opAutoDone = true; skipOp(); return; }
        if (skipRow.hidden === inOp) skipRow.hidden = !inOp;
      }
      const t = Math.min(segPos(), segDur()), d = segDur();
      prog.style.width = d ? (t / d) * 100 + "%" : "0";
      const full = yt.getDuration() || 0, loaded = (yt.getVideoLoadedFraction() || 0) * full;
      buf.style.width = (segFrom || segTo) && d ? Math.min(100, Math.max(0, (loaded - segFrom) / d) * 100) + "%" : (yt.getVideoLoadedFraction() || 0) * 100 + "%";
      timeEl.textContent = fmt(t) + " / " + fmt(d);
    };

    if (!id) { fail(L(YT_ERRORS[2])); return { destroy() {} }; }

    const savedRaw = store.get(posKey, 0);
    // Saqlangan joy bo'lak ichida bo'lmasa (masalan eski to'plam videosidan qolgan) — boshidan boshlaymiz
    const saved = segTo && savedRaw >= segTo - segFrom - 5 ? 0 : savedRaw;
    function start() {
      if (started) return;
      started = true;
      root.classList.add("started");
      loadYT().then(() => {
        if (destroyed) return;
        makeYT(segFrom + (saved > 5 ? Math.floor(saved) : 0));
        timer = setInterval(save, 3000);
        tick = setInterval(drawTime, 250);
      });
    }
    /*
      ruAudio: videoda rasmiy ruscha ovoz yo'lagi bor, lekin YouTube uni o'zi yoqmaydi va API orqali ham tanlab bo'lmaydi.
      Odatda pleyer boshqa videolardagidek YouTube tugmalarisiz (controls: 0) ishlaydi.
      Tomoshabin video ostidagi «⚙ Ovozni tanlash» ni bossa — pleyer o'sha joyidan YouTube'ning o'z tugmalari bilan
      qayta ochiladi (ytUi), u ⚙ → «Звуковая дорожка» → «Русский» ni tanlaydi va «Tayyor» ni bosadi —
      pleyer yana tugmalarsiz holatga qaytadi. YouTube tanlovni eslab qoladi. Menyu ko'rsatmadagidek ruscha bo'lsin: hl=ru.
    */
    let ytUi = false;
    function makeYT(at) {
      let host = $(".yt-frame");
      if (!host) { host = document.createElement("div"); host.className = "yt-frame"; $(".yt-stage").prepend(host); }
      ready = false; ccSet = false;
      yt = new YT.Player(host, {
          host: "https://www.youtube-nocookie.com",
          videoId: id,
          playerVars: Object.assign(
            { rel: 0, playsinline: 1, controls: ytUi ? 1 : 0, fs: 0, iv_load_policy: 3, autoplay: 1, start: Math.floor(at),
              hl: movie.ruAudio ? "ru" : (window.AF_I18N && window.AF_I18N.lang) || "uz" },
            segTo ? { end: Math.ceil(segTo) } : {},
            movie.cc && ccOn ? { cc_load_policy: 1, cc_lang_pref: movie.cc } : {} // subtitr tilini avtomatik yoqish
          ),
          events: {
            onReady: (e) => {
              ready = true;
              e.target.setPlaybackRate(speed);
              e.target.setVolume(+vol.value);
              e.target.playVideo();
              drawPlay(); drawVol(); drawTime();
            },
            onPlaybackRateChange: (e) => { speed = e.data; store.set("animefan.speed", speed); chipSpeed.textContent = speed + "x"; },
            onStateChange: (e) => {
              drawPlay();
              if (e.data === YT.PlayerState.PLAYING) {
                coverBtn.hidden = true;
                if (!ccSet) {
                  ccSet = true;
                  // Ruscha ovozli videoda YouTube o'zi inglizcha subtitrni yoqib qo'yadi — o'chiramiz (kerak bo'lsa CC tugmasi bor)
                  if (movie.ruAudio && !movie.cc) { try { yt.unloadModule("captions"); } catch (er) {} }
                  else setCc(ccOn);
                }
              }
              if (e.data === YT.PlayerState.ENDED) finish();
              else if (e.data === YT.PlayerState.PLAYING && segEnded && segPos() < segDur() - 1) segEnded = false; // qayta ko'rilyapti
              else if (e.data === YT.PlayerState.PAUSED) save();
            },
            onError: (e) => fail(L(YT_ERRORS[e.data] || "p.loadFail"))
          }
        });
    }
    // «⚙ Ovozni tanlash» / «Tayyor»: pleyerni shu joyidan YouTube tugmalari bilan yoki ularsiz qayta ochadi
    function setYtUi(on) {
      ytUi = on;
      drawAudioHint();
      if (!on) {
        store.set("animefan.ruAudioSet", true);
        if (movie.cc) ccOn = false; // ruscha ovoz tanlandi — subtitr shart emas («RU sub» bilan qayta yoqsa bo'ladi)
      }
      if (!started) { start(); return; }
      if (!yt) return;
      const at = yt.getCurrentTime ? yt.getCurrentTime() || 0 : 0;
      try { yt.destroy(); } catch (e) {}
      makeYT(at > 1 ? at : segFrom + (saved > 5 ? saved : 0));
    }
    function drawAudioHint() {
      const box = root.querySelector(".p-audio-hint");
      if (!box) return;
      box.classList.toggle("on", ytUi);
      box.innerHTML = `<span class="p-audio-ico">🔊</span><span class="p-audio-text">${L(ytUi ? "p.ruAudio.steps" : "p.ruAudio")}</span>` +
        `<button type="button" class="p-audio-btn" data-act="${ytUi ? "audio-done" : "audio-pick"}">${L(ytUi ? "p.ruAudio.done" : "p.ruAudio.pick")}</button>`;
    }

    /* ---------- Bizning tugmalar ---------- */
    const toggle = () => { if (!started) { start(); return; } if (!ready) return; isPlaying() ? yt.pauseVideo() : yt.playVideo(); };
    const seekRel = (rel) => { segEnded = false; yt.seekTo(segFrom + Math.min(Math.max(0, rel), Math.max(0, segDur() - 1)), true); };
    const seekBy = (s) => { if (!ready) return; seekRel(segPos() + s); drawTime(); };
    // Subtitr (YouTube'dagi rasmiy subtitr yo'lagi): yoqish/o'chirish
    let ccOn = !!movie.cc && !ruChosen, ccSet = false;
    function setCc(on) {
      if (!ready || !movie.cc) return;
      try {
        if (on) { yt.loadModule("captions"); yt.setOption("captions", "track", { languageCode: movie.cc }); }
        else yt.unloadModule("captions");
      } catch (e) {}
      const chip = root.querySelector(".p-cc"); if (chip) chip.classList.toggle("on", on);
    }
    // Openingni o'tkazib yuborish: opening tugaydigan joyga sakraymiz
    function skipOp() { if (!ready || !op) return; yt.seekTo(op[1], true); skipRow.hidden = true; }
    const isFs = () => (document.fullscreenElement || document.webkitFullscreenElement) === root || root.classList.contains("fake-fs");
    function toggleFs() {
      if (isFs()) {
        if (root.classList.contains("fake-fs")) root.classList.remove("fake-fs");
        else (document.exitFullscreen || document.webkitExitFullscreen).call(document);
      } else if (root.requestFullscreen) root.requestFullscreen().catch(() => root.classList.add("fake-fs"));
      else if (root.webkitRequestFullscreen) root.webkitRequestFullscreen();
      else root.classList.add("fake-fs"); // iPhone: oddiy elementni to'liq ekranga ochib bo'lmaydi
      setTimeout(() => { btnFs.innerHTML = isFs() ? ICON.fsExit : ICON.fs; }, 150);
    }
    const onFsChange = () => { btnFs.innerHTML = isFs() ? ICON.fsExit : ICON.fs; root.classList.toggle("fs", isFs()); };
    document.addEventListener("fullscreenchange", onFsChange);
    document.addEventListener("webkitfullscreenchange", onFsChange);

    drawAudioHint();
    coverBtn.addEventListener("click", start);
    root.addEventListener("click", (e) => {
      const b = e.target.closest("[data-act]");
      if (!b) return;
      const act = b.dataset.act;
      if (act === "play") toggle();
      else if (act === "back") seekBy(-10);
      else if (act === "fwd") seekBy(10);
      else if (act === "fs") toggleFs();
      else if (act === "skipop") skipOp();
      else if (act === "audio-pick") setYtUi(true);
      else if (act === "audio-done") setYtUi(false);
      else if (act === "cc") { ccOn = !ccOn; setCc(ccOn); }
      else if (act === "mute") {
        if (!ready) return;
        if (yt.isMuted() || +vol.value === 0) { yt.unMute(); if (+vol.value === 0) { vol.value = 50; yt.setVolume(50); } }
        else yt.mute();
        setTimeout(drawVol, 50);
      } else if (act === "speed") {
        const i = SPEEDS.indexOf(speed);
        speed = SPEEDS[(i + 1) % SPEEDS.length];
        chipSpeed.textContent = speed + "x";
        store.set("animefan.speed", speed);
        if (ready) yt.setPlaybackRate(speed);
      }
    });
    vol.addEventListener("input", () => {
      store.set("animefan.volume", +vol.value);
      if (!ready) return;
      yt.setVolume(+vol.value);
      if (+vol.value > 0 && yt.isMuted()) yt.unMute();
      drawVol();
    });

    // Vaqt chizig'i: bosib yoki surib kerakli joyga o'tish
    const ratioAt = (x) => { const r = bar.getBoundingClientRect(); return Math.min(1, Math.max(0, (x - r.left) / r.width)); };
    let dragging = false;
    const seekTo = (x) => { if (!ready) return; seekRel(ratioAt(x) * segDur()); prog.style.width = ratioAt(x) * 100 + "%"; };
    bar.addEventListener("pointerdown", (e) => { dragging = true; bar.setPointerCapture(e.pointerId); seekTo(e.clientX); });
    bar.addEventListener("pointermove", (e) => {
      const r = bar.getBoundingClientRect();
      if (ready) { hoverT.textContent = fmt(ratioAt(e.clientX) * segDur()); hoverT.style.left = (e.clientX - r.left) + "px"; }
      if (dragging) seekTo(e.clientX);
    });
    bar.addEventListener("pointerup", () => { dragging = false; });

    // Klaviatura: probel/K — pauza, ←/→ — 5 soniya, F — to'liq ekran, M — ovoz
    root.addEventListener("keydown", (e) => {
      if (/input|textarea/i.test(e.target.tagName) && e.target !== vol) return;
      const k = e.key.toLowerCase();
      if (k === " " || k === "k") { e.preventDefault(); toggle(); }
      else if (k === "arrowleft") { e.preventDefault(); seekBy(-10); }
      else if (k === "arrowright") { e.preventDefault(); seekBy(10); }
      else if (k === "f") toggleFs();
      else if (k === "m") btnMute.click();
      else if (k === "s" && !skipRow.hidden) skipOp();
    });

    if (opts.autoplay) start(); // keyingi qismga avtomatik o'tganda muqovasiz darhol boshlanadi

    return {
      destroy() {
        destroyed = true;
        clearInterval(timer);
        clearInterval(tick);
        document.removeEventListener("fullscreenchange", onFsChange);
        document.removeEventListener("webkitfullscreenchange", onFsChange);
        save();
        if (yt && yt.destroy) yt.destroy();
      }
    };
  }

  function createPlayer(container, movie, opts = {}) {
    if (movie.youtube) return createYouTube(container, movie, opts);
    container.innerHTML = `
      <div class="player loading" tabindex="0">
        <video playsinline preload="metadata" poster="${movie.poster || ""}"></video>
        <div class="p-center"><div class="p-spinner"></div><div class="p-big">${ICON.play.replace("<svg", '<svg width="36" height="36" fill="#fff"')}</div></div>
        <div class="p-toast"></div>
        <div class="p-menu" data-menu="speed"></div>
        <div class="p-menu" data-menu="quality"></div>
        <div class="p-controls">
          <div class="p-bar"><div class="p-buf"></div><div class="p-prog"></div><div class="p-hover-time"></div></div>
          <div class="p-row">
            <button class="p-btn" data-act="play" title="${L("p.play")}">${ICON.play}</button>
            <button class="p-btn p-hide-sm" data-act="back" title="${L("p.back")}">${ICON.back}</button>
            <button class="p-btn p-hide-sm" data-act="fwd" title="${L("p.fwd")}">${ICON.fwd}</button>
            <button class="p-btn" data-act="mute" title="${L("p.mute")}">${ICON.vol}</button>
            <input class="p-vol" type="range" min="0" max="1" step="0.05" aria-label="${L("p.volume")}">
            <span class="p-time">0:00 / 0:00</span>
            <span class="p-spacer"></span>
            <button class="p-chip" data-act="speed" title="${L("p.speed")}">1x</button>
            <button class="p-chip" data-act="quality" title="${L("p.quality")}">${L("p.auto")}</button>
            <button class="p-btn p-hide-sm" data-act="pip" title="${L("p.pip")}">${ICON.pip}</button>
            <button class="p-btn" data-act="fs" title="${L("p.fs")}">${ICON.fs}</button>
          </div>
        </div>
      </div>`;

    const root = container.querySelector(".player");
    const video = root.querySelector("video");
    const $ = (s) => root.querySelector(s);
    const btnPlay = $('[data-act="play"]'), btnMute = $('[data-act="mute"]'), btnFs = $('[data-act="fs"]');
    const chipSpeed = $('[data-act="speed"]'), chipQ = $('[data-act="quality"]');
    const menuSpeed = $('[data-menu="speed"]'), menuQ = $('[data-menu="quality"]');
    const bar = $(".p-bar"), prog = $(".p-prog"), buf = $(".p-buf"), hoverT = $(".p-hover-time");
    const timeEl = $(".p-time"), vol = $(".p-vol"), toast = $(".p-toast");

    let hls = null;
    let speed = store.get("animefan.speed", 1);
    let quality = "auto";          // "auto" yoki 1080/720/...
    let available = {};           // { 720: hlsLevelIndex | mp4Url }
    let toastTimer, hideTimer;

    const showToast = (t) => {
      toast.textContent = t; toast.classList.add("show");
      clearTimeout(toastTimer); toastTimer = setTimeout(() => toast.classList.remove("show"), 1200);
    };

    /* ---------- Manba yuklash ---------- */
    function loadSource() {
      if (movie.hls && window.Hls && Hls.isSupported()) {
        hls = new Hls({ capLevelToPlayerSize: false });
        hls.loadSource(movie.hls);
        hls.attachMedia(video);
        hls.on(Hls.Events.MANIFEST_PARSED, () => {
          available = {};
          hls.levels.forEach((lv, i) => {
            const q = nearestQuality(lv.height || 0);
            // har bir sifat uchun eng yuqori bitreytli darajani olamiz
            if (available[q] === undefined || hls.levels[available[q]].bitrate < lv.bitrate) available[q] = i;
          });
          renderQualityMenu();
          applyResume();
        });
        hls.on(Hls.Events.LEVEL_SWITCHED, (_, d) => {
          if (quality === "auto") {
            const h = hls.levels[d.level] && hls.levels[d.level].height;
            chipQ.textContent = L("p.auto") + (h ? " · " + nearestQuality(h) + "p" : "");
          }
        });
        hls.on(Hls.Events.ERROR, (_, d) => {
          if (!d.fatal) return;
          if (d.type === Hls.ErrorTypes.NETWORK_ERROR) hls.startLoad();
          else if (d.type === Hls.ErrorTypes.MEDIA_ERROR) hls.recoverMediaError();
          else showToast(L("p.loadFail"));
        });
      } else if (movie.hls && video.canPlayType("application/vnd.apple.mpegurl")) {
        // Safari / iPhone — sifat brauzer tomonidan avtomatik tanlanadi
        video.src = movie.hls;
        available = {};
        renderQualityMenu();
        video.addEventListener("loadedmetadata", applyResume, { once: true });
      } else if (movie.mp4) {
        available = {};
        Object.keys(movie.mp4).forEach((k) => (available[nearestQuality(+k)] = movie.mp4[k]));
        const best = Math.max(...Object.keys(available).map(Number));
        quality = best;
        video.src = available[best];
        renderQualityMenu();
        video.addEventListener("loadedmetadata", applyResume, { once: true });
      }
    }

    function applyResume() {
      video.playbackRate = speed;
      const saved = store.get("animefan.pos." + movie.id, 0);
      if (saved > 5 && video.duration && saved < video.duration - 10) {
        video.currentTime = saved;
        showToast(L("p.resume") + fmt(saved));
      }
    }

    /* ---------- Sifat ---------- */
    function renderQualityMenu() {
      const isHls = !!hls;
      let html = "<h4>" + L("p.quality") + "</h4>";
      if (isHls || Object.keys(available).length === 0) {
        html += `<button data-q="auto" class="${quality === "auto" ? "on" : ""}">${L("p.auto")}</button>`;
      }
      QUALITIES.forEach((q) => {
        const ok = available[q] !== undefined;
        const label = q + "p" + (q >= 720 ? "<small>HD</small>" : "");
        html += `<button data-q="${q}" ${ok ? "" : `disabled title="${L("p.unavail")}"`} class="${quality === q ? "on" : ""}">${label}</button>`;
      });
      menuQ.innerHTML = html;
      chipQ.textContent = quality === "auto" ? L("p.auto") : quality + "p";
    }

    function setQuality(q) {
      if (q === "auto") {
        quality = "auto";
        if (hls) hls.currentLevel = -1;
      } else {
        q = +q;
        if (available[q] === undefined) return;
        quality = q;
        if (hls) {
          hls.currentLevel = available[q];
        } else {
          const t = video.currentTime, wasPlaying = !video.paused;
          video.src = available[q];
          video.addEventListener("loadedmetadata", () => {
            video.currentTime = t; video.playbackRate = speed;
            if (wasPlaying) video.play();
          }, { once: true });
        }
      }
      renderQualityMenu();
      showToast(L("p.quality") + ": " + (q === "auto" ? L("p.auto") : q + "p"));
    }

    /* ---------- Tezlik ---------- */
    function renderSpeedMenu() {
      menuSpeed.innerHTML = "<h4>" + L("p.speed") + "</h4>" + SPEEDS.map((s) =>
        `<button data-s="${s}" class="${s === speed ? "on" : ""}">${s === 1 ? L("p.normal") : s + "x"}</button>`).join("");
      chipSpeed.textContent = speed + "x";
    }
    function setSpeed(s) {
      speed = Math.min(2, Math.max(0.5, s));
      video.playbackRate = speed;
      store.set("animefan.speed", speed);
      renderSpeedMenu();
      showToast(L("p.speed") + ": " + speed + "x");
    }

    /* ---------- Boshqaruv ---------- */
    const togglePlay = () => (video.paused ? video.play() : video.pause());
    const seekBy = (d) => { video.currentTime = Math.max(0, Math.min(video.duration || 0, video.currentTime + d)); showToast((d > 0 ? "+" : "") + d + " s"); };
    const toggleFs = () => {
      if (document.fullscreenElement) document.exitFullscreen();
      else if (root.requestFullscreen) root.requestFullscreen();
      else if (video.webkitEnterFullscreen) video.webkitEnterFullscreen();
    };
    const closeMenus = () => { menuSpeed.classList.remove("open"); menuQ.classList.remove("open"); };

    root.addEventListener("click", (e) => {
      const act = e.target.closest("[data-act]"), sBtn = e.target.closest("[data-s]"), qBtn = e.target.closest("[data-q]");
      if (sBtn) { setSpeed(+sBtn.dataset.s); closeMenus(); return; }
      if (qBtn) { if (!qBtn.disabled) { setQuality(qBtn.dataset.q); closeMenus(); } return; }
      if (act) {
        const a = act.dataset.act;
        if (a === "play") togglePlay();
        else if (a === "back") seekBy(-10);
        else if (a === "fwd") seekBy(10);
        else if (a === "mute") video.muted = !video.muted;
        else if (a === "fs") toggleFs();
        else if (a === "pip") { if (document.pictureInPictureElement) document.exitPictureInPicture(); else if (video.requestPictureInPicture) video.requestPictureInPicture().catch(() => {}); }
        else if (a === "speed") { menuQ.classList.remove("open"); menuSpeed.classList.toggle("open"); }
        else if (a === "quality") { menuSpeed.classList.remove("open"); menuQ.classList.toggle("open"); }
        return;
      }
      if (e.target.closest(".p-menu, .p-controls")) return;
      if (menuSpeed.classList.contains("open") || menuQ.classList.contains("open")) { closeMenus(); return; }
      togglePlay();
    });
    video.addEventListener("dblclick", toggleFs);

    vol.value = store.get("animefan.vol", 1);
    video.volume = vol.value;
    vol.addEventListener("input", () => { video.volume = vol.value; video.muted = +vol.value === 0; store.set("animefan.vol", +vol.value); });
    video.addEventListener("volumechange", () => { btnMute.innerHTML = video.muted || video.volume === 0 ? ICON.mute : ICON.vol; });

    // Progress bar
    const seekFromEvent = (e) => {
      const r = bar.getBoundingClientRect();
      const x = ((e.touches ? e.touches[0].clientX : e.clientX) - r.left) / r.width;
      return Math.max(0, Math.min(1, x)) * (video.duration || 0);
    };
    let dragging = false;
    bar.addEventListener("pointerdown", (e) => { dragging = true; bar.setPointerCapture(e.pointerId); video.currentTime = seekFromEvent(e); });
    bar.addEventListener("pointermove", (e) => {
      const t = seekFromEvent(e), r = bar.getBoundingClientRect();
      hoverT.textContent = fmt(t); hoverT.style.left = (e.clientX - r.left) + "px";
      if (dragging) video.currentTime = t;
    });
    bar.addEventListener("pointerup", () => (dragging = false));

    let lastSave = 0;
    video.addEventListener("timeupdate", () => {
      const d = video.duration || 0;
      prog.style.width = d ? (video.currentTime / d) * 100 + "%" : "0";
      timeEl.textContent = fmt(video.currentTime) + " / " + fmt(d);
      if (Date.now() - lastSave > 3000 && video.currentTime > 0) {
        lastSave = Date.now();
        store.set("animefan.pos." + movie.id, video.currentTime);
        if (d) store.set("animefan.pct." + movie.id, video.currentTime / d);
      }
    });
    video.addEventListener("progress", () => {
      const d = video.duration; if (!d || !video.buffered.length) return;
      buf.style.width = (video.buffered.end(video.buffered.length - 1) / d) * 100 + "%";
    });
    video.addEventListener("play", () => { root.classList.add("playing"); btnPlay.innerHTML = ICON.pause; poke(); });
    video.addEventListener("pause", () => { root.classList.remove("playing"); btnPlay.innerHTML = ICON.play; root.classList.remove("hide-ui"); });
    video.addEventListener("waiting", () => root.classList.add("loading"));
    ["canplay", "playing", "loadeddata"].forEach((ev) => video.addEventListener(ev, () => root.classList.remove("loading")));
    video.addEventListener("ratechange", () => { if (video.playbackRate !== speed) video.playbackRate = speed; });
    video.addEventListener("ended", () => { store.set("animefan.pos." + movie.id, 0); store.set("animefan.pct." + movie.id, 1); if (opts.onEnded) opts.onEnded(); });

    document.addEventListener("fullscreenchange", () => {
      const on = document.fullscreenElement === root;
      root.classList.toggle("fs", on);
      btnFs.innerHTML = on ? ICON.fsExit : ICON.fs;
    });

    // Boshqaruv panelini avtomatik yashirish
    const poke = () => {
      root.classList.remove("hide-ui");
      clearTimeout(hideTimer);
      hideTimer = setTimeout(() => { if (!video.paused && !menuSpeed.classList.contains("open") && !menuQ.classList.contains("open")) root.classList.add("hide-ui"); }, 2800);
    };
    root.addEventListener("mousemove", poke);
    root.addEventListener("touchstart", poke, { passive: true });

    // Klaviatura
    const onKey = (e) => {
      if (/input|textarea/i.test(document.activeElement.tagName) && document.activeElement.type !== "range") return;
      const k = e.key.toLowerCase();
      if (k === " " || k === "k") { e.preventDefault(); togglePlay(); }
      else if (k === "arrowright") { e.preventDefault(); seekBy(10); }
      else if (k === "arrowleft") { e.preventDefault(); seekBy(-10); }
      else if (k === "arrowup") { e.preventDefault(); video.volume = Math.min(1, video.volume + 0.1); vol.value = video.volume; showToast(L("p.volume") + ": " +Math.round(video.volume * 100) + "%"); }
      else if (k === "arrowdown") { e.preventDefault(); video.volume = Math.max(0, video.volume - 0.1); vol.value = video.volume; showToast(L("p.volume") + ": " +Math.round(video.volume * 100) + "%"); }
      else if (k === "f") toggleFs();
      else if (k === "m") video.muted = !video.muted;
      else if (k === ">" || k === ".") { const i = SPEEDS.indexOf(speed); if (i < SPEEDS.length - 1) setSpeed(SPEEDS[i + 1]); }
      else if (k === "<" || k === ",") { const i = SPEEDS.indexOf(speed); if (i > 0) setSpeed(SPEEDS[i - 1]); }
      poke();
    };
    document.addEventListener("keydown", onKey);

    renderSpeedMenu();
    renderQualityMenu();
    loadSource();
    if (opts.autoplay) video.play().catch(() => {});

    return {
      destroy() {
        document.removeEventListener("keydown", onKey);
        if (video.currentTime > 0) store.set("animefan.pos." + movie.id, video.currentTime);
        if (hls) hls.destroy();
        video.removeAttribute("src"); video.load();
      }
    };
  }

  window.AnimeFanPlayer = { create: createPlayer, store, ytId };
})();
