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

  const YT_ERRORS = {
    2: "Video havolasi noto'g'ri.",
    5: "Bu videoni brauzeringiz o'ynata olmadi.",
    100: "Video topilmadi — o'chirilgan yoki yopiq.",
    101: "Video egasi uni boshqa saytlarda ko'rsatishni taqiqlagan.",
    150: "Video egasi uni boshqa saytlarda ko'rsatishni taqiqlagan (yoki sizning mamlakatingizda yopiq).",
    153: "YouTube saytni aniqlay olmadi. Saytni http:// yoki https:// orqali oching."
  };

  function createYouTube(container, movie, opts) {
    const id = ytId(movie.youtube);
    container.innerHTML = `
      <div class="player yt">
        <div class="yt-frame"></div>
        <div class="yt-msg" hidden></div>
      </div>`;
    const root = container.querySelector(".player");
    const msg = root.querySelector(".yt-msg");
    const posKey = "animefan.pos." + movie.id, pctKey = "animefan.pct." + movie.id;
    let yt = null, timer = null, destroyed = false;

    const save = () => {
      if (!yt || !yt.getCurrentTime) return;
      const t = yt.getCurrentTime(), d = yt.getDuration();
      if (t > 0) { store.set(posKey, t); if (d) store.set(pctKey, t / d); }
    };
    const fail = (text) => {
      msg.hidden = false;
      msg.innerHTML = `<p>${text}</p><a class="btn btn-primary" href="https://www.youtube.com/watch?v=${id}" target="_blank" rel="noopener">YouTube'da ochish</a>`;
    };

    if (!id) { fail(YT_ERRORS[2]); return { destroy() {} }; }

    const saved = store.get(posKey, 0);
    loadYT().then(() => {
      if (destroyed) return;
      yt = new YT.Player(root.querySelector(".yt-frame"), {
        host: "https://www.youtube-nocookie.com",
        videoId: id,
        playerVars: Object.assign(
          { rel: 0, playsinline: 1, modestbranding: 1, autoplay: opts.autoplay ? 1 : 0, start: saved > 5 ? Math.floor(saved) : 0 },
          movie.cc ? { cc_load_policy: 1, cc_lang_pref: movie.cc, hl: movie.cc } : {} // subtitr tilini avtomatik yoqish
        ),
        events: {
          onReady: (e) => e.target.setPlaybackRate(store.get("animefan.speed", 1)),
          onPlaybackRateChange: (e) => store.set("animefan.speed", e.data),
          onStateChange: (e) => {
            if (e.data === YT.PlayerState.ENDED) { store.set(posKey, 0); store.set(pctKey, 1); }
            else if (e.data === YT.PlayerState.PAUSED) save();
          },
          onError: (e) => fail(YT_ERRORS[e.data] || "Videoni yuklab bo'lmadi.")
        }
      });
      timer = setInterval(save, 3000);
    });

    return {
      destroy() {
        destroyed = true;
        clearInterval(timer);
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
            <button class="p-btn" data-act="play" title="Ijro / Pauza (Space)">${ICON.play}</button>
            <button class="p-btn p-hide-sm" data-act="back" title="10 s orqaga (←)">${ICON.back}</button>
            <button class="p-btn p-hide-sm" data-act="fwd" title="10 s oldinga (→)">${ICON.fwd}</button>
            <button class="p-btn" data-act="mute" title="Ovoz (M)">${ICON.vol}</button>
            <input class="p-vol" type="range" min="0" max="1" step="0.05" aria-label="Ovoz balandligi">
            <span class="p-time">0:00 / 0:00</span>
            <span class="p-spacer"></span>
            <button class="p-chip" data-act="speed" title="Tezlik">1x</button>
            <button class="p-chip" data-act="quality" title="Sifat">Avto</button>
            <button class="p-btn p-hide-sm" data-act="pip" title="Kichik oyna">${ICON.pip}</button>
            <button class="p-btn" data-act="fs" title="To'liq ekran (F)">${ICON.fs}</button>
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
            chipQ.textContent = "Avto" + (h ? " · " + nearestQuality(h) + "p" : "");
          }
        });
        hls.on(Hls.Events.ERROR, (_, d) => {
          if (!d.fatal) return;
          if (d.type === Hls.ErrorTypes.NETWORK_ERROR) hls.startLoad();
          else if (d.type === Hls.ErrorTypes.MEDIA_ERROR) hls.recoverMediaError();
          else showToast("Videoni yuklab bo'lmadi");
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
        showToast("Davom ettirilmoqda: " + fmt(saved));
      }
    }

    /* ---------- Sifat ---------- */
    function renderQualityMenu() {
      const isHls = !!hls;
      let html = "<h4>Sifat</h4>";
      if (isHls || Object.keys(available).length === 0) {
        html += `<button data-q="auto" class="${quality === "auto" ? "on" : ""}">Avto</button>`;
      }
      QUALITIES.forEach((q) => {
        const ok = available[q] !== undefined;
        const label = q + "p" + (q >= 720 ? "<small>HD</small>" : "");
        html += `<button data-q="${q}" ${ok ? "" : "disabled title='Bu video uchun mavjud emas'"} class="${quality === q ? "on" : ""}">${label}</button>`;
      });
      menuQ.innerHTML = html;
      chipQ.textContent = quality === "auto" ? "Avto" : quality + "p";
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
      showToast("Sifat: " + (q === "auto" ? "Avto" : q + "p"));
    }

    /* ---------- Tezlik ---------- */
    function renderSpeedMenu() {
      menuSpeed.innerHTML = "<h4>Tezlik</h4>" + SPEEDS.map((s) =>
        `<button data-s="${s}" class="${s === speed ? "on" : ""}">${s === 1 ? "Oddiy (1x)" : s + "x"}</button>`).join("");
      chipSpeed.textContent = speed + "x";
    }
    function setSpeed(s) {
      speed = Math.min(2, Math.max(0.5, s));
      video.playbackRate = speed;
      store.set("animefan.speed", speed);
      renderSpeedMenu();
      showToast("Tezlik: " + speed + "x");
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
    video.addEventListener("ended", () => { store.set("animefan.pos." + movie.id, 0); store.set("animefan.pct." + movie.id, 1); });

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
      else if (k === "arrowup") { e.preventDefault(); video.volume = Math.min(1, video.volume + 0.1); vol.value = video.volume; showToast("Ovoz: " + Math.round(video.volume * 100) + "%"); }
      else if (k === "arrowdown") { e.preventDefault(); video.volume = Math.max(0, video.volume - 0.1); vol.value = video.volume; showToast("Ovoz: " + Math.round(video.volume * 100) + "%"); }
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
